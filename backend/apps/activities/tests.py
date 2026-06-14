from datetime import timedelta

import pytest
from django.contrib.auth import get_user_model
from django.urls import reverse
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APIClient

from .models import Activity, Category

User = get_user_model()


@pytest.fixture
def category(db):
    return Category.objects.create(name="Talleres", slug="talleres")


@pytest.fixture
def activity(db, category):
    now = timezone.now()
    return Activity.objects.create(
        title="Taller de Reciclaje",
        slug="taller-de-reciclaje",
        description="Aprende a reciclar en casa",
        category=category,
        location="Centro Cultural",
        start_datetime=now + timedelta(days=1),
        end_datetime=now + timedelta(days=1, hours=2),
        capacity=10,
        status=Activity.Status.PUBLISHED,
    )


@pytest.mark.django_db
class TestActivityList:
    def test_list_published_activities(self, activity):
        client = APIClient()
        response = client.get(reverse("activities:activity-list"))
        assert response.status_code == status.HTTP_200_OK
        assert response.data["count"] == 1

    def test_draft_hidden_from_anonymous(self, activity):
        activity.status = Activity.Status.DRAFT
        activity.save()
        client = APIClient()
        response = client.get(reverse("activities:activity-list"))
        assert response.data["count"] == 0

    def test_filter_by_category(self, activity):
        client = APIClient()
        response = client.get(reverse("activities:activity-list"), {"category": "talleres"})
        assert response.data["count"] == 1

    def test_create_requires_staff(self, activity, category):
        client = APIClient()
        payload = {
            "title": "Nueva actividad",
            "slug": "nueva-actividad",
            "description": "desc",
            "category_id": category.id,
            "location": "Plaza",
            "start_datetime": "2030-01-01T10:00:00Z",
            "end_datetime": "2030-01-01T12:00:00Z",
            "capacity": 5,
        }
        response = client.post(reverse("activities:activity-list"), payload, format="json")
        assert response.status_code == status.HTTP_401_UNAUTHORIZED

    def test_create_as_staff(self, activity, category):
        staff = User.objects.create_user(username="staff", password="S3curePass!23", is_staff=True)
        client = APIClient()
        client.force_authenticate(staff)
        payload = {
            "title": "Nueva actividad",
            "slug": "nueva-actividad",
            "description": "desc",
            "category_id": category.id,
            "location": "Plaza",
            "start_datetime": "2030-01-01T10:00:00Z",
            "end_datetime": "2030-01-01T12:00:00Z",
            "capacity": 5,
        }
        response = client.post(reverse("activities:activity-list"), payload, format="json")
        assert response.status_code == status.HTTP_201_CREATED
