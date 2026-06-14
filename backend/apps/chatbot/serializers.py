from rest_framework import serializers

from .models import Conversation, Message


class MessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = ("id", "sender", "text", "intent", "confidence", "created_at")
        read_only_fields = fields


class ConversationSerializer(serializers.ModelSerializer):
    messages = MessageSerializer(many=True, read_only=True)

    class Meta:
        model = Conversation
        fields = ("id", "session_key", "is_active", "messages", "created_at", "updated_at")
        read_only_fields = fields


class ChatRequestSerializer(serializers.Serializer):
    message = serializers.CharField(max_length=1000, allow_blank=False)
    session_key = serializers.CharField(max_length=64, required=False, allow_blank=True)


class ChatResponseSerializer(serializers.Serializer):
    conversation_id = serializers.IntegerField()
    session_key = serializers.CharField()
    reply = MessageSerializer()
