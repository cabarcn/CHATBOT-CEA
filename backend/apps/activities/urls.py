from rest_framework.routers import DefaultRouter

from .views import ActivityViewSet, CategoryViewSet

app_name = "activities"

router = DefaultRouter()
router.register("categories", CategoryViewSet, basename="category")
router.register("", ActivityViewSet, basename="activity")

urlpatterns = router.urls
