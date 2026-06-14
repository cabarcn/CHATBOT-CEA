from django.contrib import admin

from .models import QueryLog


@admin.register(QueryLog)
class QueryLogAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "session_id", "intent", "confidence", "created_at")
    list_filter = ("intent",)
    search_fields = ("query_text", "response_text", "session_id", "user__username")
    readonly_fields = ("user", "session_id", "query_text", "response_text", "intent", "confidence", "created_at")
