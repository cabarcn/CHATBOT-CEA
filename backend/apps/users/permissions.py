from rest_framework import permissions


class IsAdminRole(permissions.BasePermission):
    """Allow access only to users with admin role or staff/superuser status."""

    def has_permission(self, request, view):
        user = request.user
        return bool(
            user and user.is_authenticated and (user.is_staff or user.is_superuser or user.role == user.Role.ADMIN)
        )


class IsSelf(permissions.BasePermission):
    """Allow access only to the user object matching the current authenticated user."""

    def has_object_permission(self, request, view, obj):
        return obj == request.user
