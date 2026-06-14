from rest_framework.routers import DefaultRouter

from .views import AnnouncementViewSet, FAQCategoryViewSet, FAQViewSet

app_name = "content"

router = DefaultRouter()
router.register("faq-categories", FAQCategoryViewSet, basename="faq-category")
router.register("faqs", FAQViewSet, basename="faq")
router.register("announcements", AnnouncementViewSet, basename="announcement")

urlpatterns = router.urls
