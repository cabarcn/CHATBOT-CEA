from rest_framework import permissions


class IsAdminOrReadOnly(permissions.BasePermission):
    """Allow read access to anyone, write access only to staff/admin users."""

    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)


class IsOwnerOrAdmin(permissions.BasePermission):
    """Allow access only to the owner of an object or staff/admin users."""

    def has_object_permission(self, request, view, obj):
        if request.user and request.user.is_staff:
            return True
        owner = getattr(obj, "user", None)
        return owner == request.user
