from django.conf import settings
from django.db import models

from apps.core.models import TimeStampedModel


class Inscription(TimeStampedModel):
    class Status(models.TextChoices):
        PENDING = "pending", "Pendiente"
        CONFIRMED = "confirmed", "Confirmada"
        CANCELLED = "cancelled", "Cancelada"
        ATTENDED = "attended", "Asistió"
        NO_SHOW = "no_show", "No asistió"

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="inscriptions")
    activity = models.ForeignKey("activities.Activity", on_delete=models.CASCADE, related_name="inscriptions")
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ["-created_at"]
        unique_together = ("user", "activity")

    def __str__(self):
        return f"{self.user} -> {self.activity} ({self.status})"
