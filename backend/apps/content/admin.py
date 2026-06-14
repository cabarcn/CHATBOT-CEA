from django.contrib import admin

from .models import EducationalContent


@admin.register(EducationalContent)
class EducationalContentAdmin(admin.ModelAdmin):
    list_display = ("title", "content_type", "category", "is_published", "order")
    list_filter = ("content_type", "category", "is_published")
    search_fields = ("title", "body", "keywords")
