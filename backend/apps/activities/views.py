from rest_framework import viewsets

from apps.core.permissions import IsAdminOrReadOnly

from .filters import ActivityFilter
from .models import Activity
from .serializers import ActivityCreateSerializer, ActivityListSerializer, ActivitySerializer


class ActivityViewSet(viewsets.ModelViewSet):
    permission_classes = (IsAdminOrReadOnly,)
    filterset_class = ActivityFilter
    search_fields = ["title", "description"]
    ordering_fields = ["date_start", "title"]

    def get_queryset(self):
        queryset = Activity.objects.all()
        if not (self.request.user.is_authenticated and self.request.user.is_admin):
            queryset = queryset.filter(is_active=True)
        return queryset

    def get_serializer_class(self):
        if self.action == "list":
            return ActivityListSerializer
        if self.action in ("create", "update", "partial_update"):
            return ActivityCreateSerializer
        return ActivitySerializer

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
