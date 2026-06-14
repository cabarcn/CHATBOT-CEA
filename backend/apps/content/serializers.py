from rest_framework import serializers

from .models import FAQ, Announcement, FAQCategory


class FAQCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQCategory
        fields = ("id", "name", "slug")


class FAQSerializer(serializers.ModelSerializer):
    category = FAQCategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=FAQCategory.objects.all(), source="category", write_only=True, required=False, allow_null=True
    )

    class Meta:
        model = FAQ
        fields = ("id", "category", "category_id", "question", "answer", "keywords", "is_active", "priority")


class AnnouncementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Announcement
        fields = ("id", "title", "body", "is_active", "publish_at", "created_at")
