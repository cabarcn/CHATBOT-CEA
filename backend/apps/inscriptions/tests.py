from datetime import timedelta

import pytest
from django.contrib.auth import get_user_model
from django.urls import reverse
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APIClient

from apps.activities.models import Activity

from .models import Inscription

User = get_user_model()


@pytest.fixture
def activity(db):
    tomorrow = (timezone.now() + timedelta(days=1)).date()
    return Activity.objects.create(
        title="Taller de Reciclaje",
        description="desc",
        location="Centro Cultural",
        date_start=tomorrow,
        date_end=tomorrow,
        time_start="10:00",
        time_end="12:00",
        max_capacity=1,
        type=Activity.ActivityType.WORKSHOP,
        target_audience=Activity.TargetAudience.EVERYONE,
    )


@pytest.fixture
def user(db):
    return User.objects.create_user(username="vecino", email="vecino@example.com", password="S3curePass!23")


@pytest.mark.django_db
class TestInscriptions:
    def test_create_inscription(self, activity, user):
        client = APIClient()
        client.force_authenticate(user)
        response = client.post(reverse("inscription-list"), {"activity": activity.id}, format="json")
        assert response.status_code == status.HTTP_201_CREATED
        assert Inscription.objects.filter(user=user, activity=activity).exists()

    def test_duplicate_inscription_rejected(self, activity, user):
        Inscription.objects.create(user=user, activity=activity)
        client = APIClient()
        client.force_authenticate(user)
        response = client.post(reverse("inscription-list"), {"activity": activity.id}, format="json")
        assert response.status_code == status.HTTP_400_BAD_REQUEST

    def test_full_activity_rejected(self, activity, user):
        other = User.objects.create_user(username="otro", email="otro@example.com", password="S3curePass!23")
        Inscription.objects.create(user=other, activity=activity, status=Inscription.Status.CONFIRMED)
        client = APIClient()
        client.force_authenticate(user)
        response = client.post(reverse("inscription-list"), {"activity": activity.id}, format="json")
        assert response.status_code == status.HTTP_400_BAD_REQUEST

    def test_cancel_inscription(self, activity, user):
        inscription = Inscription.objects.create(user=user, activity=activity)
        client = APIClient()
        client.force_authenticate(user)
        url = reverse("inscription-cancel", args=[inscription.id])
        response = client.post(url)
        assert response.status_code == status.HTTP_200_OK
        inscription.refresh_from_db()
        assert inscription.status == Inscription.Status.CANCELLED

    def test_mark_attended_requires_admin(self, activity, user):
        inscription = Inscription.objects.create(user=user, activity=activity)
        client = APIClient()
        client.force_authenticate(user)
        url = reverse("inscription-mark-attended", args=[inscription.id])
        response = client.post(url)
        assert response.status_code == status.HTTP_403_FORBIDDEN

    def test_mark_attended_as_admin(self, activity, user):
        admin = User.objects.create_user(
            username="admin", email="admin@example.com", password="S3curePass!23", is_admin=True
        )
        inscription = Inscription.objects.create(user=user, activity=activity)
        client = APIClient()
        client.force_authenticate(admin)
        url = reverse("inscription-mark-attended", args=[inscription.id])
        response = client.post(url)
        assert response.status_code == status.HTTP_200_OK
        inscription.refresh_from_db()
        assert inscription.attended is True
