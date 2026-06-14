from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from apps.activities.views import ActivityViewSet
from apps.chatbot.views import ChatbotViewSet
from apps.content.views import EducationalContentViewSet
from apps.core.views import ReportViewSet
from apps.inscriptions.views import InscriptionViewSet
from apps.users.views import HealthCheckView, LoginViewSet, LogoutView, RegisterViewSet, UserViewSet

router = DefaultRouter()
router.register("activities", ActivityViewSet, basename="activity")
router.register("inscriptions", InscriptionViewSet, basename="inscription")
router.register("chatbot", ChatbotViewSet, basename="chatbot")
router.register("content", EducationalContentViewSet, basename="educational-content")
router.register("users", UserViewSet, basename="user")
router.register("admin/reports", ReportViewSet, basename="report")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/register/", RegisterViewSet.as_view({"post": "register"}), name="auth-register"),
    path("api/auth/login/", LoginViewSet.as_view({"post": "login"}), name="auth-login"),
    path("api/auth/logout/", LogoutView.as_view({"post": "logout"}), name="auth-logout"),
    path("api/auth/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/auth/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/health/", HealthCheckView.as_view(), name="health-check"),
    path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
    path("api/docs/", SpectacularSwaggerView.as_view(url_name="schema"), name="swagger-ui"),
    path("api/", include(router.urls)),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
