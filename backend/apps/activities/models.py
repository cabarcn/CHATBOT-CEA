from django.conf import settings
from django.db import models

from apps.core.models import TimeStampedModel


class Category(TimeStampedModel):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name_plural = "categories"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Activity(TimeStampedModel):
    class Status(models.TextChoices):
        DRAFT = "draft", "Borrador"
        PUBLISHED = "published", "Publicada"
        CANCELLED = "cancelled", "Cancelada"
        FINISHED = "finished", "Finalizada"

    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True)
    description = models.TextField()
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name="activities")
    location = models.CharField(max_length=255)
    start_datetime = models.DateTimeField()
    end_datetime = models.DateTimeField()
    capacity = models.PositiveIntegerField(default=0, help_text="0 = sin límite")
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.DRAFT)
    image = models.ImageField(upload_to="activities/", blank=True, null=True)
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="created_activities"
    )

    class Meta:
        ordering = ["-start_datetime"]
        verbose_name_plural = "activities"

    def __str__(self):
        return self.title

    @property
    def available_spots(self):
        if self.capacity == 0:
            return None
        taken = self.inscriptions.filter(status__in=["pending", "confirmed"]).count()
        return max(self.capacity - taken, 0)

    @property
    def is_full(self):
        spots = self.available_spots
        return spots is not None and spots <= 0
