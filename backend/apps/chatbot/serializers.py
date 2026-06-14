from rest_framework import serializers

from .models import QueryLog


class ChatMessageSerializer(serializers.Serializer):
    message = serializers.CharField(max_length=1000, allow_blank=False)
    session_id = serializers.CharField(max_length=64, required=False, allow_blank=True)


class ChatResponseSerializer(serializers.Serializer):
    reply = serializers.CharField()
    intent = serializers.CharField()
    confidence = serializers.FloatField()
    session_id = serializers.CharField()


class QueryLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = QueryLog
        fields = ("id", "session_id", "query_text", "response_text", "intent", "confidence", "created_at")
        read_only_fields = fields
