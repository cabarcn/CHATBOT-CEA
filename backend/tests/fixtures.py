from datetime import timedelta

import factory
from django.contrib.auth import get_user_model
from django.utils import timezone
from factory.django import DjangoModelFactory

from apps.activities.models import Activity
from apps.content.models import EducationalContent

User = get_user_model()


class UserFactory(DjangoModelFactory):
    class Meta:
        model = User

    username = factory.Sequence(lambda n: f"user{n}")
    email = factory.LazyAttribute(lambda o: f"{o.username}@example.com")
    full_name = "Usuario de Prueba"

    @factory.post_generation
    def password(obj, create, extracted=None, **kwargs):
        obj.set_password(extracted or "S3curePass!23")
        if create:
            obj.save()


class ActivityFactory(DjangoModelFactory):
    class Meta:
        model = Activity

    title = factory.Sequence(lambda n: f"Actividad {n}")
    description = "Descripción de la actividad"
    long_description = "Descripción larga de la actividad"
    location = "Centro Cultural CEA"
    date_start = factory.LazyFunction(lambda: (timezone.now() + timedelta(days=1)).date())
    date_end = factory.LazyFunction(lambda: (timezone.now() + timedelta(days=1)).date())
    time_start = "10:00"
    time_end = "12:00"
    max_capacity = 10
    type = Activity.ActivityType.WORKSHOP
    target_audience = Activity.TargetAudience.EVERYONE
    is_active = True


class EducationalContentFactory(DjangoModelFactory):
    class Meta:
        model = EducationalContent

    title = "¿Cuál es el horario de atención del CEA?"
    content_type = EducationalContent.ContentType.FAQ
    body = "Atendemos de lunes a viernes de 9:00 a 18:00."
    keywords = "horario,atencion,horarios"
    is_published = True
