from django.contrib import admin

from .models import FAQ, Announcement, FAQCategory


@admin.register(FAQCategory)
class FAQCategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ("question", "category", "priority", "is_active")
    list_filter = ("category", "is_active")
    search_fields = ("question", "answer", "keywords")


@admin.register(Announcement)
class AnnouncementAdmin(admin.ModelAdmin):
    list_display = ("title", "is_active", "publish_at", "created_at")
    list_filter = ("is_active",)
