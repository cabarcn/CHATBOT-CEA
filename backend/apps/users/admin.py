from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User, UserNotificationPreferences


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ("username", "email", "full_name", "is_admin", "is_staff")
    list_filter = ("is_admin", "is_staff", "is_superuser", "is_active")
    fieldsets = UserAdmin.fieldsets + (("Información CEA", {"fields": ("full_name", "phone", "is_admin")}),)


@admin.register(UserNotificationPreferences)
class UserNotificationPreferencesAdmin(admin.ModelAdmin):
    list_display = ("user", "email_confirmations", "email_reminders", "sms_reminders", "push_notifications")
