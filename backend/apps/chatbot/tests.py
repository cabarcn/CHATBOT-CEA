import pytest
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from apps.content.models import FAQ, FAQCategory

from .engine import get_bot_response
from .models import Conversation, Message


@pytest.fixture
def faq(db):
    category = FAQCategory.objects.create(name="General", slug="general")
    return FAQ.objects.create(
        category=category,
        question="¿Cuál es el horario de atención del CEA?",
        answer="Atendemos de lunes a viernes de 9:00 a 18:00.",
        keywords="horario,atencion,horarios",
    )


@pytest.mark.django_db
class TestChatbotEngine:
    def test_greeting(self):
        result = get_bot_response("Hola, buenos dias")
        assert result["intent"] == "greeting"

    def test_help(self):
        result = get_bot_response("ayuda")
        assert result["intent"] == "help"

    def test_faq_match(self, faq):
        result = get_bot_response("¿Cuál es el horario de atencion?")
        assert result["intent"] == "faq"
        assert "9:00" in result["text"]

    def test_fallback(self):
        result = get_bot_response("xyzabc123 random text")
        assert result["intent"] == "fallback"


@pytest.mark.django_db
class TestChatMessageView:
    def test_send_message_creates_conversation(self):
        client = APIClient()
        response = client.post(reverse("chatbot:message"), {"message": "Hola"}, format="json")
        assert response.status_code == status.HTTP_200_OK
        assert Conversation.objects.count() == 1
        assert Message.objects.filter(sender=Message.Sender.BOT).count() == 1

    def test_conversation_history(self):
        client = APIClient()
        response = client.post(reverse("chatbot:message"), {"message": "Hola"}, format="json")
        session_key = response.data["session_key"]
        history_response = client.get(reverse("chatbot:conversation-detail", args=[session_key]))
        assert history_response.status_code == status.HTTP_200_OK
        assert len(history_response.data["messages"]) == 2
