import pytest
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from .models import FAQ, FAQCategory


@pytest.fixture
def faq(db):
    category = FAQCategory.objects.create(name="Inscripciones", slug="inscripciones")
    return FAQ.objects.create(
        category=category,
        question="¿Cómo me inscribo a un taller?",
        answer="Debes ingresar a la sección Actividades y presionar 'Inscribirme'.",
        keywords="inscribir,inscripcion,taller",
    )


@pytest.mark.django_db
class TestFAQ:
    def test_list_active_faqs(self, faq):
        client = APIClient()
        response = client.get(reverse("content:faq-list"))
        assert response.status_code == status.HTTP_200_OK
        assert response.data["count"] == 1

    def test_inactive_faq_hidden(self, faq):
        faq.is_active = False
        faq.save()
        client = APIClient()
        response = client.get(reverse("content:faq-list"))
        assert response.data["count"] == 0
