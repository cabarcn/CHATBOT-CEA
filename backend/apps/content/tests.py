import pytest
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient

from .models import EducationalContent


@pytest.fixture
def content(db):
    return EducationalContent.objects.create(
        title="¿Cómo me inscribo a un taller?",
        content_type=EducationalContent.ContentType.FAQ,
        body="Debes ingresar a la sección Actividades y presionar 'Inscribirme'.",
        keywords="inscribir,inscripcion,taller",
    )


@pytest.mark.django_db
class TestEducationalContent:
    def test_list_published_content(self, content):
        client = APIClient()
        response = client.get(reverse("educational-content-list"))
        assert response.status_code == status.HTTP_200_OK
        assert response.data["count"] == 1

    def test_unpublished_hidden(self, content):
        content.is_published = False
        content.save()
        client = APIClient()
        response = client.get(reverse("educational-content-list"))
        assert response.data["count"] == 0
