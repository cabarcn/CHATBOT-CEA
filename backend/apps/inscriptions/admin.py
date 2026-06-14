from django.contrib import admin

from .models import Inscription


@admin.register(Inscription)
class InscriptionAdmin(admin.ModelAdmin):
    list_display = ("user", "activity", "status", "created_at")
    list_filter = ("status",)
    search_fields = ("user__username", "user__email", "activity__title")
