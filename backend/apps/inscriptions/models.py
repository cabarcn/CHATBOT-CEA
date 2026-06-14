import secrets

from django.conf import settings
from django.db import models
from django.utils import timezone

from apps.core.models import TimeStampedModel


def generate_confirmation_code():
    return secrets.token_hex(6).upper()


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
    confirmation_code = models.CharField(max_length=20, unique=True, default=generate_confirmation_code)
    inscription_date = models.DateTimeField(auto_now_add=True)
    attended = models.BooleanField(default=False)
    attendance_date = models.DateTimeField(null=True, blank=True)
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ["-inscription_date"]
        unique_together = ("user", "activity")

    def __str__(self):
        return f"{self.user} -> {self.activity} ({self.status})"

    def save(self, *args, **kwargs):
        is_new = self._state.adding
        super().save(*args, **kwargs)
        if is_new and self.status in (self.Status.PENDING, self.Status.CONFIRMED):
            self.activity.reserve_cupo()

    def delete(self, *args, **kwargs):
        if self.status in (self.Status.PENDING, self.Status.CONFIRMED):
            self.activity.free_cupo()
        super().delete(*args, **kwargs)

    def mark_attended(self):
        self.attended = True
        self.attendance_date = timezone.now()
        self.status = self.Status.ATTENDED
        self.save(update_fields=["attended", "attendance_date", "status", "updated_at"])

    def cancel(self, reason=""):
        if self.status in (self.Status.PENDING, self.Status.CONFIRMED):
            self.activity.free_cupo()
        self.status = self.Status.CANCELLED
        if reason:
            self.notes = reason
        self.save(update_fields=["status", "notes", "updated_at"])
