from django.conf import settings
from django.db import models

from apps.core.models import TimeStampedModel


class QueryLog(TimeStampedModel):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, related_name="query_logs", null=True, blank=True
    )
    session_id = models.CharField(max_length=64, db_index=True, blank=True)
    query_text = models.TextField()
    response_text = models.TextField()
    intent = models.CharField(max_length=100, blank=True)
    confidence = models.FloatField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"[{self.intent}] {self.query_text[:50]}"
