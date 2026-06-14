from rest_framework import viewsets

from apps.core.permissions import IsAdminOrReadOnly

from .models import EducationalContent
from .serializers import EducationalContentSerializer


class EducationalContentViewSet(viewsets.ModelViewSet):
    serializer_class = EducationalContentSerializer
    permission_classes = (IsAdminOrReadOnly,)
    filterset_fields = ("content_type", "category")
    search_fields = ["title", "body", "keywords"]
    ordering_fields = ["order", "title", "created_at"]

    def get_queryset(self):
        queryset = EducationalContent.objects.all()
        if not (self.request.user.is_authenticated and self.request.user.is_admin):
            queryset = queryset.filter(is_published=True)
        return queryset
