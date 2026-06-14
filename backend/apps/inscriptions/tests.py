from datetime import timedelta

import pytest
from django.contrib.auth import get_user_model
from django.urls import reverse
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APIClient

from apps.activities.models import Activity, Category

from .models import Inscription

User = get_user_model()


@pytest.fixture
def activity(db):
    category = Category.objects.create(name="Talleres", slug="talleres")
    now = timezone.now()
    return Activity.objects.create(
        title="Taller de Reciclaje",
        slug="taller-de-reciclaje",
        description="desc",
        category=category,
        location="Centro Cultural",
        start_datetime=now + timedelta(days=1),
        end_datetime=now + timedelta(days=1, hours=2),
        capacity=1,
        status=Activity.Status.PUBLISHED,
    )


@pytest.fixture
def user(db):
    return User.objects.create_user(username="vecino", email="vecino@example.com", password="S3curePass!23")


@pytest.mark.django_db
class TestInscriptions:
    def test_create_inscription(self, activity, user):
        client = APIClient()
        client.force_authenticate(user)
        response = client.post(reverse("inscriptions:inscription-list"), {"activity_id": activity.id}, format="json")
        assert response.status_code == status.HTTP_201_CREATED
        assert Inscription.objects.filter(user=user, activity=activity).exists()

    def test_duplicate_inscription_rejected(self, activity, user):
        Inscription.objects.create(user=user, activity=activity)
        client = APIClient()
        client.force_authenticate(user)
        response = client.post(reverse("inscriptions:inscription-list"), {"activity_id": activity.id}, format="json")
        assert response.status_code == status.HTTP_400_BAD_REQUEST

    def test_full_activity_rejected(self, activity, user):
        other = User.objects.create_user(username="otro", email="otro@example.com", password="S3curePass!23")
        Inscription.objects.create(user=other, activity=activity, status=Inscription.Status.CONFIRMED)
        client = APIClient()
        client.force_authenticate(user)
        response = client.post(reverse("inscriptions:inscription-list"), {"activity_id": activity.id}, format="json")
        assert response.status_code == status.HTTP_400_BAD_REQUEST

    def test_cancel_inscription(self, activity, user):
        inscription = Inscription.objects.create(user=user, activity=activity)
        client = APIClient()
        client.force_authenticate(user)
        url = reverse("inscriptions:inscription-cancel", args=[inscription.id])
        response = client.post(url)
        assert response.status_code == status.HTTP_200_OK
        inscription.refresh_from_db()
        assert inscription.status == Inscription.Status.CANCELLED
