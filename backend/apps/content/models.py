from django.db import models

from apps.core.models import TimeStampedModel


class FAQCategory(TimeStampedModel):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True)

    class Meta:
        verbose_name = "FAQ category"
        verbose_name_plural = "FAQ categories"
        ordering = ["name"]

    def __str__(self):
        return self.name


class FAQ(TimeStampedModel):
    category = models.ForeignKey(FAQCategory, on_delete=models.SET_NULL, null=True, related_name="faqs")
    question = models.CharField(max_length=500)
    answer = models.TextField()
    keywords = models.CharField(
        max_length=500,
        blank=True,
        help_text="Palabras clave separadas por comas usadas para coincidencias del chatbot",
    )
    is_active = models.BooleanField(default=True)
    priority = models.PositiveIntegerField(default=0, help_text="Mayor prioridad = se prueba primero")

    class Meta:
        verbose_name = "FAQ"
        verbose_name_plural = "FAQs"
        ordering = ["-priority", "question"]

    def __str__(self):
        return self.question


class Announcement(TimeStampedModel):
    title = models.CharField(max_length=255)
    body = models.TextField()
    is_active = models.BooleanField(default=True)
    publish_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title
