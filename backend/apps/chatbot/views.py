import uuid

from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from apps.core.throttling import ChatThrottle

from .engine import get_bot_response
from .models import QueryLog
from .serializers import ChatMessageSerializer, ChatResponseSerializer, QueryLogSerializer


class ChatbotViewSet(viewsets.ViewSet):
    permission_classes = (permissions.AllowAny,)
    throttle_classes = (ChatThrottle,)

    @action(detail=False, methods=["post"])
    def message(self, request):
        serializer = ChatMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        message_text = serializer.validated_data["message"]
        session_id = serializer.validated_data.get("session_id") or uuid.uuid4().hex

        bot_data = get_bot_response(message_text)

        QueryLog.objects.create(
            user=request.user if request.user.is_authenticated else None,
            session_id=session_id,
            query_text=message_text,
            response_text=bot_data["text"],
            intent=bot_data["intent"],
            confidence=bot_data["confidence"],
        )

        response_data = {
            "reply": bot_data["text"],
            "intent": bot_data["intent"],
            "confidence": bot_data["confidence"],
            "session_id": session_id,
        }
        return Response(ChatResponseSerializer(response_data).data, status=status.HTTP_200_OK)

    @action(detail=False, methods=["get"], permission_classes=(permissions.IsAuthenticated,))
    def history(self, request):
        logs = QueryLog.objects.filter(user=request.user)
        return Response(QueryLogSerializer(logs, many=True).data)
