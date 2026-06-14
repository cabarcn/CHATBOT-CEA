from rest_framework import serializers

from apps.activities.serializers import ActivityListSerializer

from .models import Inscription


class InscriptionSerializer(serializers.ModelSerializer):
    activity_title = serializers.CharField(source="activity.title", read_only=True)
    activity_date = serializers.DateField(source="activity.date_start", read_only=True)
    user = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Inscription
        fields = (
            "id",
            "user",
            "activity",
            "activity_title",
            "activity_date",
            "status",
            "confirmation_code",
            "inscription_date",
            "attended",
            "attendance_date",
            "notes",
        )
        read_only_fields = (
            "id",
            "user",
            "status",
            "confirmation_code",
            "inscription_date",
            "attended",
            "attendance_date",
        )


class InscriptionCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Inscription
        fields = ("activity",)

    def validate_activity(self, activity):
        if not activity.is_active:
            raise serializers.ValidationError("La actividad no está disponible para inscripción.")
        if activity.is_full:
            raise serializers.ValidationError("La actividad ya alcanzó su capacidad máxima.")
        return activity

    def validate(self, attrs):
        request = self.context["request"]
        activity = attrs.get("activity")
        if activity and Inscription.objects.filter(user=request.user, activity=activity).exists():
            raise serializers.ValidationError("Ya estás inscrito en esta actividad.")
        return attrs

    def create(self, validated_data):
        validated_data["user"] = self.context["request"].user
        return super().create(validated_data)


class InscriptionListSerializer(serializers.ModelSerializer):
    activity = ActivityListSerializer(read_only=True)

    class Meta:
        model = Inscription
        fields = ("id", "activity", "status", "confirmation_code", "inscription_date", "attended")
