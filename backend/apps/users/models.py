from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Custom user model for the CEA chatbot platform."""

    class Role(models.TextChoices):
        CITIZEN = "citizen", "Ciudadano"
        STAFF = "staff", "Funcionario CEA"
        ADMIN = "admin", "Administrador"

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.CITIZEN)
    phone_number = models.CharField(max_length=20, blank=True)
    rut = models.CharField(max_length=12, blank=True, unique=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.get_full_name() or self.username

    @property
    def is_cea_staff(self):
        return self.role in (self.Role.STAFF, self.Role.ADMIN) or self.is_staff
