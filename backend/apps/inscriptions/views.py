from django.conf import settings
from django.core.mail import send_mail
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from apps.core.permissions import IsAdmin, IsOwnerOrAdmin
from apps.core.throttling import InscriptionThrottle

from .models import Inscription
from .serializers import InscriptionCreateSerializer, InscriptionListSerializer, InscriptionSerializer


class InscriptionViewSet(viewsets.ModelViewSet):
    permission_classes = (permissions.IsAuthenticated, IsOwnerOrAdmin)
    http_method_names = ["get", "post", "delete", "head", "options"]

    def get_queryset(self):
        user = self.request.user
        queryset = Inscription.objects.select_related("activity", "user")
        if user.is_admin:
            return queryset
        return queryset.filter(user=user)

    def get_serializer_class(self):
        if self.action == "create":
            return InscriptionCreateSerializer
        if self.action == "list":
            return InscriptionListSerializer
        return InscriptionSerializer

    def get_throttles(self):
        if self.action == "create":
            return [InscriptionThrottle()]
        return super().get_throttles()

    def perform_create(self, serializer):
        inscription = serializer.save()
        send_mail(
            subject=f"Inscripción recibida: {inscription.activity.title}",
            message=(
                f"Hola {inscription.user.full_name or inscription.user.username},\n\n"
                f"Tu inscripción a la actividad '{inscription.activity.title}' ha sido registrada.\n"
                f"Código de confirmación: {inscription.confirmation_code}\n\n"
                "Equipo CEA"
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[inscription.user.email] if inscription.user.email else [],
            fail_silently=True,
        )

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        instance = serializer.instance
        return Response(
            InscriptionSerializer(instance, context={"request": request}).data, status=status.HTTP_201_CREATED
        )

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):
        inscription = self.get_object()
        inscription.cancel(reason=request.data.get("reason", ""))
        return Response(InscriptionSerializer(inscription, context={"request": request}).data)

    @action(detail=True, methods=["post"], permission_classes=(permissions.IsAuthenticated, IsAdmin))
    def mark_attended(self, request, pk=None):
        inscription = self.get_object()
        inscription.mark_attended()
        return Response(InscriptionSerializer(inscription, context={"request": request}).data)
