from rest_framework import serializers

from .models import Activity, Category


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ("id", "name", "slug", "description")


class ActivitySerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source="category", write_only=True, required=False, allow_null=True
    )
    available_spots = serializers.ReadOnlyField()
    is_full = serializers.ReadOnlyField()

    class Meta:
        model = Activity
        fields = (
            "id",
            "title",
            "slug",
            "description",
            "category",
            "category_id",
            "location",
            "start_datetime",
            "end_datetime",
            "capacity",
            "status",
            "image",
            "available_spots",
            "is_full",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "created_at", "updated_at")

    def validate(self, attrs):
        start = attrs.get("start_datetime", getattr(self.instance, "start_datetime", None))
        end = attrs.get("end_datetime", getattr(self.instance, "end_datetime", None))
        if start and end and end <= start:
            raise serializers.ValidationError(
                {"end_datetime": "La fecha de término debe ser posterior a la fecha de inicio."}
            )
        return attrs
