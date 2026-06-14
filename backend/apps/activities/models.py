from django.conf import settings
from django.core.exceptions import ValidationError
from django.db import models

from apps.core.models import TimeStampedModel


class Activity(TimeStampedModel):
    class ActivityType(models.TextChoices):
        WORKSHOP = "workshop", "Taller"
        GUIDED_TOUR = "guided_tour", "Visita guiada"
        WEBINAR = "webinar", "Webinar"
        TALK = "talk", "Charla"
        EXHIBITION = "exhibition", "Exposición"

    class TargetAudience(models.TextChoices):
        CHILDREN = "ninos", "Niños"
        TEENAGERS = "adolescentes", "Adolescentes"
        ADULTS = "adultos", "Adultos"
        TEACHERS = "profesores", "Profesores"
        FAMILIES = "familias", "Familias"
        EVERYONE = "todos", "Todos"

    title = models.CharField(max_length=200)
    description = models.TextField()
    long_description = models.TextField(blank=True)

    date_start = models.DateField()
    date_end = models.DateField()
    time_start = models.TimeField()
    time_end = models.TimeField()

    location = models.CharField(max_length=255)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    longitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)

    max_capacity = models.PositiveIntegerField()
    current_cupo = models.PositiveIntegerField(default=0, help_text="Cupos actualmente ocupados")

    type = models.CharField(max_length=20, choices=ActivityType.choices)
    target_audience = models.CharField(max_length=20, choices=TargetAudience.choices, default=TargetAudience.EVERYONE)

    instructor = models.CharField(max_length=255, blank=True)
    instructor_email = models.EmailField(blank=True)

    requirements = models.TextField(blank=True)
    materials_provided = models.TextField(blank=True)
    image_url = models.URLField(blank=True)

    is_active = models.BooleanField(default=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="created_activities"
    )

    class Meta:
        ordering = ["date_start", "time_start"]
        verbose_name_plural = "activities"

    def __str__(self):
        return self.title

    def clean(self):
        super().clean()
        if self.date_end and self.date_start and self.date_end < self.date_start:
            raise ValidationError({"date_end": "La fecha de término debe ser igual o posterior a la fecha de inicio."})
        if self.current_cupo > self.max_capacity:
            raise ValidationError({"current_cupo": "El cupo actual no puede superar la capacidad máxima."})

    @property
    def available_cupo(self):
        return max(self.max_capacity - self.current_cupo, 0)

    @property
    def is_full(self):
        return self.current_cupo >= self.max_capacity

    def has_available_cupo(self):
        return self.available_cupo > 0

    def reserve_cupo(self):
        if not self.has_available_cupo():
            raise ValidationError("No hay cupos disponibles para esta actividad.")
        self.current_cupo += 1
        self.save(update_fields=["current_cupo", "updated_at"])

    def free_cupo(self):
        if self.current_cupo > 0:
            self.current_cupo -= 1
            self.save(update_fields=["current_cupo", "updated_at"])
