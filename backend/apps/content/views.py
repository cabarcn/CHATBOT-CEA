from django.db.models import Q
from django.utils import timezone
from rest_framework import viewsets

from apps.core.permissions import IsAdminOrReadOnly

from .models import FAQ, Announcement, FAQCategory
from .serializers import AnnouncementSerializer, FAQCategorySerializer, FAQSerializer


class FAQCategoryViewSet(viewsets.ModelViewSet):
    queryset = FAQCategory.objects.all()
    serializer_class = FAQCategorySerializer
    permission_classes = (IsAdminOrReadOnly,)
    lookup_field = "slug"


class FAQViewSet(viewsets.ModelViewSet):
    serializer_class = FAQSerializer
    permission_classes = (IsAdminOrReadOnly,)

    def get_queryset(self):
        queryset = FAQ.objects.select_related("category").all()
        if not (self.request.user.is_authenticated and self.request.user.is_staff):
            queryset = queryset.filter(is_active=True)
        return queryset


class AnnouncementViewSet(viewsets.ModelViewSet):
    serializer_class = AnnouncementSerializer
    permission_classes = (IsAdminOrReadOnly,)

    def get_queryset(self):
        queryset = Announcement.objects.all()
        if not (self.request.user.is_authenticated and self.request.user.is_staff):
            queryset = queryset.filter(is_active=True).filter(
                Q(publish_at__isnull=True) | Q(publish_at__lte=timezone.now())
            )
        return queryset
