from rest_framework.throttling import ScopedRateThrottle, UserRateThrottle


class ChatThrottle(UserRateThrottle):
    """Rate limit for the chatbot message endpoint to avoid abuse."""

    scope = "chat"
    THROTTLE_RATES = {"chat": "30/min"}


class InscriptionThrottle(UserRateThrottle):
    """Rate limit for creating inscriptions."""

    scope = "inscription"
    THROTTLE_RATES = {"inscription": "10/hour"}


class AuthRateThrottle(ScopedRateThrottle):
    """Rate limit for authentication-related endpoints (login/register)."""

    scope = "auth"
