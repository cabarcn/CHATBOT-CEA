import pytest
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

User = get_user_model()


@pytest.mark.django_db
class TestUserRegistration:
    def setup_method(self):
        self.client = APIClient()
        self.url = reverse("users:register")

    def test_register_success(self):
        payload = {
            "username": "juanperez",
            "email": "juan@example.com",
            "password": "S3curePass!23",
            "password2": "S3curePass!23",
            "first_name": "Juan",
            "last_name": "Perez",
        }
        response = self.client.post(self.url, payload, format="json")
        assert response.status_code == status.HTTP_201_CREATED
        assert "access" in response.data
        assert User.objects.filter(username="juanperez").exists()

    def test_register_password_mismatch(self):
        payload = {
            "username": "juanperez2",
            "email": "juan2@example.com",
            "password": "S3curePass!23",
            "password2": "Different!23",
        }
        response = self.client.post(self.url, payload, format="json")
        assert response.status_code == status.HTTP_400_BAD_REQUEST

    def test_register_duplicate_email(self):
        User.objects.create_user(username="existing", email="dup@example.com", password="S3curePass!23")
        payload = {
            "username": "newuser",
            "email": "dup@example.com",
            "password": "S3curePass!23",
            "password2": "S3curePass!23",
        }
        response = self.client.post(self.url, payload, format="json")
        assert response.status_code == status.HTTP_400_BAD_REQUEST


@pytest.mark.django_db
class TestMeView:
    def setup_method(self):
        self.client = APIClient()
        self.user = User.objects.create_user(username="maria", email="maria@example.com", password="S3curePass!23")

    def test_me_requires_auth(self):
        response = self.client.get(reverse("users:me"))
        assert response.status_code == status.HTTP_401_UNAUTHORIZED

    def test_me_returns_profile(self):
        self.client.force_authenticate(self.user)
        response = self.client.get(reverse("users:me"))
        assert response.status_code == status.HTTP_200_OK
        assert response.data["username"] == "maria"
