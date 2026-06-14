from django.contrib import admin

from .models import Activity


@admin.register(Activity)
class ActivityAdmin(admin.ModelAdmin):
    list_display = ("title", "type", "date_start", "time_start", "max_capacity", "current_cupo", "is_active")
    list_filter = ("type", "target_audience", "is_active")
    search_fields = ("title", "description", "location")
    date_hierarchy = "date_start"
