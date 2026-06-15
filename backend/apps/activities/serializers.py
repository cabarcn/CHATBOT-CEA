from rest_framework import serializers

from .models import Activity


class ActivitySerializer(serializers.ModelSerializer):
    available_cupo = serializers.ReadOnlyField()
    is_full = serializers.ReadOnlyField()
    inscriptions_count = serializers.IntegerField(source="inscriptions.count", read_only=True)

    class Meta:
        model = Activity
        fields = (
            "id",
            "title",
            "description",
            "long_description",
            "date_start",
            "date_end",
            "time_start",
            "time_end",
            "location",
            "latitude",
            "longitude",
            "max_capacity",
            "current_cupo",
            "available_cupo",
            "is_full",
            "type",
            "target_audience",
            "instructor",
            "instructor_email",
            "requirements",
            "materials_provided",
            "image_url",
            "is_active",
            "inscriptions_count",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "current_cupo", "created_at", "updated_at")


class ActivityListSerializer(serializers.ModelSerializer):
    available_cupo = serializers.ReadOnlyField()
    is_full = serializers.ReadOnlyField()

    class Meta:
        model = Activity
        fields = (
            "id",
            "title",
            "description",
            "date_start",
            "time_start",
            "location",
            "type",
            "target_audience",
            "image_url",
            "available_cupo",
            "is_full",
        )


class ActivityCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = (
            "id",
            "title",
            "description",
            "long_description",
            "date_start",
            "date_end",
            "time_start",
            "time_end",
            "location",
            "latitude",
            "longitude",
            "max_capacity",
            "type",
            "target_audience",
            "instructor",
            "instructor_email",
            "requirements",
            "materials_provided",
            "image_url",
            "is_active",
        )

    def validate(self, attrs):
        date_start = attrs.get("date_start", getattr(self.instance, "date_start", None))
        date_end = attrs.get("date_end", getattr(self.instance, "date_end", None))
        if date_start and date_end and date_end < date_start:
            raise serializers.ValidationError(
                {"date_end": "La fecha de término debe ser igual o posterior a la fecha de inicio."}
            )

        time_start = attrs.get("time_start", getattr(self.instance, "time_start", None))
        time_end = attrs.get("time_end", getattr(self.instance, "time_end", None))
        if time_start and time_end and time_end <= time_start:
            raise serializers.ValidationError(
                {"time_end": "La hora de término debe ser posterior a la hora de inicio."}
            )

        return attrs
