from rest_framework import serializers

from .models import EducationalContent


class EducationalContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = EducationalContent
        fields = (
            "id",
            "title",
            "content_type",
            "category",
            "body",
            "keywords",
            "is_published",
            "order",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "created_at", "updated_at")
