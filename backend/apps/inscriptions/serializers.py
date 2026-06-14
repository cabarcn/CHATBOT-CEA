from rest_framework import serializers

from apps.activities.models import Activity
from apps.activities.serializers import ActivitySerializer

from .models import Inscription


class InscriptionSerializer(serializers.ModelSerializer):
    activity = ActivitySerializer(read_only=True)
    activity_id = serializers.PrimaryKeyRelatedField(
        queryset=Activity.objects.all(), source="activity", write_only=True
    )
    user = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Inscription
        fields = ("id", "user", "activity", "activity_id", "status", "notes", "created_at", "updated_at")
        read_only_fields = ("id", "user", "status", "created_at", "updated_at")

    def validate_activity_id(self, activity):
        if activity.is_full:
            raise serializers.ValidationError("La actividad ya alcanzó su capacidad máxima.")
        if activity.status != Activity.Status.PUBLISHED:
            raise serializers.ValidationError("La actividad no está disponible para inscripción.")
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


class InscriptionStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Inscription
        fields = ("status", "notes")
