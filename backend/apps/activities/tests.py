from datetime import timedelta

import pytest
from django.contrib.auth import get_user_model
from django.urls import reverse
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APIClient

from .models import Activity

User = get_user_model()


@pytest.fixture
def activity(db):
    tomorrow = (timezone.now() + timedelta(days=1)).date()
    return Activity.objects.create(
        title="Taller de Reciclaje",
        description="Aprende a reciclar en casa",
        location="Centro Cultural",
        date_start=tomorrow,
        date_end=tomorrow,
        time_start="10:00",
        time_end="12:00",
        max_capacity=10,
        type=Activity.ActivityType.WORKSHOP,
        target_audience=Activity.TargetAudience.EVERYONE,
    )


@pytest.mark.django_db
class TestActivityList:
    def test_list_active_activities(self, activity):
        client = APIClient()
        response = client.get(reverse("activity-list"))
        assert response.status_code == status.HTTP_200_OK
        assert response.data["count"] == 1

    def test_inactive_hidden_from_anonymous(self, activity):
        activity.is_active = False
        activity.save()
        client = APIClient()
        response = client.get(reverse("activity-list"))
        assert response.data["count"] == 0

    def test_filter_by_type(self, activity):
        client = APIClient()
        response = client.get(reverse("activity-list"), {"type": "workshop"})
        assert response.data["count"] == 1

    def test_create_requires_admin(self, activity):
        client = APIClient()
        payload = {
            "title": "Nueva actividad",
            "description": "desc",
            "location": "Plaza",
            "date_start": "2030-01-01",
            "date_end": "2030-01-01",
            "time_start": "10:00",
            "time_end": "12:00",
            "max_capacity": 5,
            "type": "workshop",
            "target_audience": "todos",
        }
        response = client.post(reverse("activity-list"), payload, format="json")
        assert response.status_code == status.HTTP_401_UNAUTHORIZED

    def test_create_as_admin(self, activity):
        admin = User.objects.create_user(
            username="admin", email="admin@example.com", password="S3curePass!23", is_admin=True
        )
        client = APIClient()
        client.force_authenticate(admin)
        payload = {
            "title": "Nueva actividad",
            "description": "desc",
            "location": "Plaza",
            "date_start": "2030-01-01",
            "date_end": "2030-01-01",
            "time_start": "10:00",
            "time_end": "12:00",
            "max_capacity": 5,
            "type": "workshop",
            "target_audience": "todos",
        }
        response = client.post(reverse("activity-list"), payload, format="json")
        assert response.status_code == status.HTTP_201_CREATED
