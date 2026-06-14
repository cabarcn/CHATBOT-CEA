from datetime import timedelta

import factory
from django.contrib.auth import get_user_model
from django.utils import timezone
from factory.django import DjangoModelFactory

from apps.activities.models import Activity, Category
from apps.content.models import FAQ, FAQCategory

User = get_user_model()


class UserFactory(DjangoModelFactory):
    class Meta:
        model = User

    username = factory.Sequence(lambda n: f"user{n}")
    email = factory.LazyAttribute(lambda o: f"{o.username}@example.com")
    first_name = "Test"
    last_name = "User"

    @factory.post_generation
    def password(obj, create, extracted=None, **kwargs):
        obj.set_password(extracted or "S3curePass!23")
        if create:
            obj.save()


class CategoryFactory(DjangoModelFactory):
    class Meta:
        model = Category

    name = factory.Sequence(lambda n: f"Categoria {n}")
    slug = factory.Sequence(lambda n: f"categoria-{n}")


class ActivityFactory(DjangoModelFactory):
    class Meta:
        model = Activity

    title = factory.Sequence(lambda n: f"Actividad {n}")
    slug = factory.Sequence(lambda n: f"actividad-{n}")
    description = "Descripción de la actividad"
    category = factory.SubFactory(CategoryFactory)
    location = "Centro Cultural CEA"
    start_datetime = factory.LazyFunction(lambda: timezone.now() + timedelta(days=1))
    end_datetime = factory.LazyFunction(lambda: timezone.now() + timedelta(days=1, hours=2))
    capacity = 10
    status = Activity.Status.PUBLISHED


class FAQCategoryFactory(DjangoModelFactory):
    class Meta:
        model = FAQCategory

    name = factory.Sequence(lambda n: f"FAQ Categoria {n}")
    slug = factory.Sequence(lambda n: f"faq-categoria-{n}")


class FAQFactory(DjangoModelFactory):
    class Meta:
        model = FAQ

    category = factory.SubFactory(FAQCategoryFactory)
    question = "¿Pregunta de ejemplo?"
    answer = "Respuesta de ejemplo."
    keywords = "ejemplo"
    is_active = True
