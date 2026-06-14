from django.contrib import admin

from .models import AuditLog, SystemConfig, UserSession


@admin.register(SystemConfig)
class SystemConfigAdmin(admin.ModelAdmin):
    list_display = ("config_key", "config_type", "last_updated", "updated_by")
    search_fields = ("config_key", "description")


@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):
    list_display = ("table_name", "record_id", "action", "admin_user", "timestamp")
    list_filter = ("action", "table_name")
    readonly_fields = (
        "admin_user",
        "table_name",
        "record_id",
        "action",
        "old_values",
        "new_values",
        "timestamp",
        "ip_address",
    )


@admin.register(UserSession)
class UserSessionAdmin(admin.ModelAdmin):
    list_display = ("user", "session_token", "ip_address", "is_active", "created_at", "expires_at")
    list_filter = ("is_active",)
    search_fields = ("user__username", "session_token")
