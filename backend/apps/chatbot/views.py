import uuid

from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.throttling import ChatbotRateThrottle

from .engine import get_bot_response
from .models import Conversation, Message
from .serializers import ChatRequestSerializer, ChatResponseSerializer, ConversationSerializer, MessageSerializer


class ChatMessageView(APIView):
    """Receive a user message, generate a bot reply and persist the conversation."""

    permission_classes = (permissions.AllowAny,)
    throttle_classes = (ChatbotRateThrottle,)
    throttle_scope = "chatbot"

    def post(self, request):
        serializer = ChatRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        message_text = serializer.validated_data["message"]
        session_key = serializer.validated_data.get("session_key") or uuid.uuid4().hex

        user = request.user if request.user.is_authenticated else None
        conversation, _ = Conversation.objects.get_or_create(
            session_key=session_key,
            is_active=True,
            defaults={"user": user},
        )
        if user and conversation.user is None:
            conversation.user = user
            conversation.save(update_fields=["user"])

        Message.objects.create(conversation=conversation, sender=Message.Sender.USER, text=message_text)

        bot_data = get_bot_response(message_text)
        bot_message = Message.objects.create(
            conversation=conversation,
            sender=Message.Sender.BOT,
            text=bot_data["text"],
            intent=bot_data["intent"],
            confidence=bot_data["confidence"],
        )

        response_data = {
            "conversation_id": conversation.id,
            "session_key": conversation.session_key,
            "reply": MessageSerializer(bot_message).data,
        }
        return Response(ChatResponseSerializer(response_data).data, status=status.HTTP_200_OK)


class ConversationHistoryView(generics.RetrieveAPIView):
    """Retrieve the full message history for a conversation by session key."""

    serializer_class = ConversationSerializer
    permission_classes = (permissions.AllowAny,)
    lookup_field = "session_key"
    lookup_url_kwarg = "session_key"
    queryset = Conversation.objects.prefetch_related("messages")


class MyConversationsView(generics.ListAPIView):
    """List all conversations belonging to the authenticated user."""

    serializer_class = ConversationSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_queryset(self):
        return Conversation.objects.filter(user=self.request.user).prefetch_related("messages")
