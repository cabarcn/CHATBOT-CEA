from django.db import models

from apps.core.models import TimeStampedModel


class EducationalContent(TimeStampedModel):
    class ContentType(models.TextChoices):
        FAQ = "faq", "Pregunta frecuente"
        ARTICLE = "article", "Artículo"
        GUIDE = "guide", "Guía"
        ANNOUNCEMENT = "announcement", "Anuncio"

    title = models.CharField(max_length=255)
    content_type = models.CharField(max_length=20, choices=ContentType.choices, default=ContentType.FAQ)
    category = models.CharField(max_length=100, blank=True)
    body = models.TextField()
    keywords = models.CharField(
        max_length=500,
        blank=True,
        help_text="Palabras clave separadas por comas usadas para coincidencias del chatbot",
    )
    is_published = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "title"]

    def __str__(self):
        return self.title
