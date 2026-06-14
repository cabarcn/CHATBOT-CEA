import pytest
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from apps.content.models import EducationalContent

from .engine import get_bot_response
from .models import QueryLog


@pytest.fixture
def content(db):
    return EducationalContent.objects.create(
        title="¿Cuál es el horario de atención del CEA?",
        content_type=EducationalContent.ContentType.FAQ,
        body="Atendemos de lunes a viernes de 9:00 a 18:00.",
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

    def test_content_match(self, content):
        result = get_bot_response("¿Cuál es el horario de atencion?")
        assert result["intent"] == "content"
        assert "9:00" in result["text"]

    def test_fallback(self):
        result = get_bot_response("xyzabc123 random text")
        assert result["intent"] == "fallback"


@pytest.mark.django_db
class TestChatbotMessage:
    def test_send_message_creates_log(self):
        client = APIClient()
        response = client.post(reverse("chatbot-message"), {"message": "Hola"}, format="json")
        assert response.status_code == status.HTTP_200_OK
        assert response.data["intent"] == "greeting"
        assert QueryLog.objects.count() == 1

    def test_history_requires_auth(self):
        client = APIClient()
        response = client.get(reverse("chatbot-history"))
        assert response.status_code == status.HTTP_401_UNAUTHORIZED
