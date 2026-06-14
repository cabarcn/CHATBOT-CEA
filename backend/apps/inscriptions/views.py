from django.conf import settings
from django.core.mail import send_mail
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Inscription
from .serializers import InscriptionSerializer, InscriptionStatusUpdateSerializer


class InscriptionViewSet(viewsets.ModelViewSet):
    serializer_class = InscriptionSerializer
    permission_classes = (permissions.IsAuthenticated,)
    http_method_names = ["get", "post", "patch", "delete", "head", "options"]

    def get_queryset(self):
        user = self.request.user
        queryset = Inscription.objects.select_related("activity", "activity__category", "user")
        if user.is_staff:
            return queryset
        return queryset.filter(user=user)

    def perform_create(self, serializer):
        inscription = serializer.save()
        send_mail(
            subject=f"Inscripción recibida: {inscription.activity.title}",
            message=(
                f"Hola {inscription.user.first_name or inscription.user.username},\n\n"
                f"Tu inscripción a la actividad '{inscription.activity.title}' ha sido "
                f"registrada y está {inscription.get_status_display()}.\n\n"
                "Equipo CEA"
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[inscription.user.email] if inscription.user.email else [],
            fail_silently=True,
        )

    @action(detail=True, methods=["patch"], permission_classes=(permissions.IsAdminUser,))
    def set_status(self, request, pk=None):
        inscription = self.get_object()
        serializer = InscriptionStatusUpdateSerializer(inscription, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(InscriptionSerializer(inscription, context={"request": request}).data)

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):
        inscription = self.get_object()
        if inscription.user != request.user and not request.user.is_staff:
            return Response({"detail": "No autorizado."}, status=status.HTTP_403_FORBIDDEN)
        inscription.status = Inscription.Status.CANCELLED
        inscription.save(update_fields=["status", "updated_at"])
        return Response(InscriptionSerializer(inscription, context={"request": request}).data)
