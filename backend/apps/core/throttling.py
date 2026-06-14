from rest_framework.throttling import ScopedRateThrottle


class ChatbotRateThrottle(ScopedRateThrottle):
    """Rate limit for chatbot message endpoint to avoid abuse."""

    scope = "chatbot"


class AuthRateThrottle(ScopedRateThrottle):
    """Rate limit for authentication-related endpoints (login/register)."""

    scope = "auth"
