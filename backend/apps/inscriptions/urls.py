from rest_framework.routers import DefaultRouter

from .views import InscriptionViewSet

app_name = "inscriptions"

router = DefaultRouter()
router.register("", InscriptionViewSet, basename="inscription")

urlpatterns = router.urls
