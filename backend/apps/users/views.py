from django.contrib.auth import authenticate, get_user_model
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from apps.core.throttling import AuthRateThrottle

from .models import UserNotificationPreferences
from .serializers import (
    ChangePasswordSerializer,
    UserCreateSerializer,
    UserNotificationPreferencesSerializer,
    UserProfileSerializer,
    UserSerializer,
)

User = get_user_model()


def _tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {"refresh": str(refresh), "access": str(refresh.access_token)}


class RegisterViewSet(viewsets.ViewSet):
    """Handle new account registration."""

    permission_classes = (permissions.AllowAny,)
    throttle_classes = (AuthRateThrottle,)
    throttle_scope = "auth"

    @action(detail=False, methods=["post"])
    def register(self, request):
        serializer = UserCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(
            {"user": UserSerializer(user).data, **_tokens_for_user(user)},
            status=status.HTTP_201_CREATED,
        )


class LoginViewSet(viewsets.ViewSet):
    """Authenticate a user and issue JWT tokens."""

    permission_classes = (permissions.AllowAny,)
    throttle_classes = (AuthRateThrottle,)
    throttle_scope = "auth"

    @action(detail=False, methods=["post"])
    def login(self, request):
        identifier = request.data.get("email") or request.data.get("username")
        password = request.data.get("password")

        user = None
        if identifier:
            try:
                lookup = User.objects.get(email__iexact=identifier)
                username = lookup.username
            except User.DoesNotExist:
                username = identifier
            user = authenticate(request, username=username, password=password)

        if user is None:
            return Response({"detail": "Credenciales inválidas."}, status=status.HTTP_401_UNAUTHORIZED)

        return Response({"user": UserSerializer(user).data, **_tokens_for_user(user)})


class LogoutView(viewsets.ViewSet):
    """Invalidate the refresh token provided by the client."""

    permission_classes = (permissions.IsAuthenticated,)

    @action(detail=False, methods=["post"])
    def logout(self, request):
        refresh_token = request.data.get("refresh")
        if refresh_token:
            try:
                RefreshToken(refresh_token).blacklist()
            except Exception:
                pass
        return Response({"detail": "Sesión cerrada correctamente."}, status=status.HTTP_200_OK)


class UserViewSet(viewsets.GenericViewSet):
    """Profile management for the authenticated user."""

    serializer_class = UserSerializer
    permission_classes = (permissions.IsAuthenticated,)
    queryset = User.objects.all()

    @action(detail=False, methods=["get", "patch"], url_path="me")
    def me(self, request):
        if request.method == "PATCH":
            serializer = UserProfileSerializer(request.user, data=request.data, partial=True)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(UserSerializer(request.user).data)
        return Response(UserSerializer(request.user).data)

    @action(detail=False, methods=["get", "post"], url_path="me/notification-preferences")
    def notification_preferences(self, request):
        prefs, _ = UserNotificationPreferences.objects.get_or_create(user=request.user)
        if request.method == "POST":
            serializer = UserNotificationPreferencesSerializer(prefs, data=request.data, partial=True)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data)
        return Response(UserNotificationPreferencesSerializer(prefs).data)

    @action(detail=False, methods=["post"], url_path="me/change-password")
    def change_password(self, request):
        serializer = ChangePasswordSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        request.user.set_password(serializer.validated_data["new_password"])
        request.user.save()
        return Response({"detail": "Contraseña actualizada correctamente."}, status=status.HTTP_200_OK)


class HealthCheckView(APIView):
    permission_classes = (permissions.AllowAny,)

    def get(self, request):
        return Response({"status": "ok"})
