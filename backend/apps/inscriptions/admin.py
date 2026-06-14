from django.contrib import admin

from .models import Inscription


@admin.register(Inscription)
class InscriptionAdmin(admin.ModelAdmin):
    list_display = ("user", "activity", "status", "confirmation_code", "inscription_date", "attended")
    list_filter = ("status", "attended")
    search_fields = ("user__username", "user__email", "activity__title", "confirmation_code")
