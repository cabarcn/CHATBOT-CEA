from rest_framework import viewsets

from apps.core.permissions import IsAdminOrReadOnly

from .filters import ActivityFilter
from .models import Activity, Category
from .serializers import ActivitySerializer, CategorySerializer


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = (IsAdminOrReadOnly,)
    lookup_field = "slug"


class ActivityViewSet(viewsets.ModelViewSet):
    serializer_class = ActivitySerializer
    permission_classes = (IsAdminOrReadOnly,)
    filterset_class = ActivityFilter
    lookup_field = "slug"

    def get_queryset(self):
        queryset = Activity.objects.select_related("category").all()
        if not (self.request.user.is_authenticated and self.request.user.is_staff):
            queryset = queryset.exclude(status=Activity.Status.DRAFT)
        return queryset

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)
