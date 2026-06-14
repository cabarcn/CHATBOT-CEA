from django.contrib import admin

from .models import Conversation, Message


class MessageInline(admin.TabularInline):
    model = Message
    extra = 0
    readonly_fields = ("sender", "text", "intent", "confidence", "created_at")


@admin.register(Conversation)
class ConversationAdmin(admin.ModelAdmin):
    list_display = ("id", "session_key", "user", "is_active", "created_at")
    list_filter = ("is_active",)
    search_fields = ("session_key", "user__username")
    inlines = [MessageInline]
