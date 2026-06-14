import pytest
from django.urls import reverse
from rest_framework import status

from apps.inscriptions.models import Inscription
from tests.fixtures import ActivityFactory, UserFactory


@pytest.mark.django_db
class TestFullInscriptionFlow:
    """End-to-end flow: register, browse activities, register, and chat."""

    def test_full_flow(self, api_client):
        # 1. Register
        register_payload = {
            "username": "ciudadano1",
            "email": "ciudadano1@example.com",
            "password": "S3curePass!23",
            "password_confirm": "S3curePass!23",
            "full_name": "Ana Soto",
        }
        register_response = api_client.post(reverse("auth-register"), register_payload, format="json")
        assert register_response.status_code == status.HTTP_201_CREATED
        access_token = register_response.data["access"]
        api_client.credentials(HTTP_AUTHORIZATION=f"Bearer {access_token}")

        # 2. Browse activities
        activity = ActivityFactory()
        list_response = api_client.get(reverse("activity-list"))
        assert list_response.status_code == status.HTTP_200_OK
        assert list_response.data["count"] >= 1

        # 3. Register to an activity
        inscription_response = api_client.post(reverse("inscription-list"), {"activity": activity.id}, format="json")
        assert inscription_response.status_code == status.HTTP_201_CREATED
        assert Inscription.objects.count() == 1

        # 4. Chat with the bot
        chat_response = api_client.post(reverse("chatbot-message"), {"message": "Hola"}, format="json")
        assert chat_response.status_code == status.HTTP_200_OK
        assert chat_response.data["intent"] == "greeting"

    def test_admin_can_manage_activities(self, api_client):
        admin = UserFactory(is_admin=True)
        api_client.force_authenticate(admin)
        payload = {
            "title": "Charla de Medio Ambiente",
            "description": "Charla informativa",
            "location": "Auditorio CEA",
            "date_start": "2030-05-01",
            "date_end": "2030-05-01",
            "time_start": "10:00",
            "time_end": "12:00",
            "max_capacity": 50,
            "type": "talk",
            "target_audience": "todos",
        }
        response = api_client.post(reverse("activity-list"), payload, format="json")
        assert response.status_code == status.HTTP_201_CREATED
