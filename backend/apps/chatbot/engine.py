"""Rule-based chatbot engine for the CEA assistant.

The engine matches incoming user messages against:
1. Educational content entries (via keyword/title similarity).
2. Activity-related intents (listing upcoming activities).
3. A small set of greeting/help intents.

It returns a dict with the bot's reply text, the detected intent and a
confidence score, which is persisted as a QueryLog entry.
"""

from difflib import SequenceMatcher

from django.utils import timezone

from apps.activities.models import Activity
from apps.content.models import EducationalContent
from apps.core.utils import normalize_text

GREETING_KEYWORDS = {"hola", "buenas", "buenos dias", "buenas tardes", "buenas noches", "hey", "hi"}
HELP_KEYWORDS = {"ayuda", "que puedes hacer", "opciones", "menu"}
ACTIVITIES_KEYWORDS = {"actividad", "actividades", "taller", "talleres", "evento", "eventos", "programa"}

FALLBACK_RESPONSE = (
    "No estoy seguro de haber entendido tu consulta. Puedes preguntarme sobre "
    "actividades del CEA, cómo inscribirte, horarios, o escribir 'ayuda' para "
    "ver las opciones disponibles."
)

HELP_RESPONSE = (
    "Puedo ayudarte con:\n"
    "- Información sobre actividades y talleres disponibles\n"
    "- Cómo inscribirte en una actividad\n"
    "- Preguntas frecuentes sobre el CEA\n"
    "Escribe tu pregunta y te ayudaré a encontrar la respuesta."
)


def _similarity(a: str, b: str) -> float:
    return SequenceMatcher(None, a, b).ratio()


def _match_content(normalized_message: str):
    best_content = None
    best_score = 0.0
    for content in EducationalContent.objects.filter(is_published=True):
        score = 0.0
        keywords = [normalize_text(k) for k in content.keywords.split(",") if k.strip()]
        for keyword in keywords:
            if keyword and keyword in normalized_message:
                score = max(score, 0.9)
        title_score = _similarity(normalized_message, normalize_text(content.title))
        score = max(score, title_score)
        if score > best_score:
            best_score = score
            best_content = content
    return best_content, best_score


def _list_upcoming_activities(limit: int = 5) -> str:
    activities = Activity.objects.filter(is_active=True, date_start__gte=timezone.now().date()).order_by("date_start")[
        :limit
    ]
    if not activities:
        return "Actualmente no hay actividades próximas publicadas. ¡Vuelve a revisar pronto!"
    lines = ["Estas son las próximas actividades disponibles:"]
    for activity in activities:
        date_str = activity.date_start.strftime("%d-%m-%Y")
        lines.append(f"- {activity.title} ({date_str}) en {activity.location}")
    lines.append("Puedes inscribirte desde la sección 'Actividades' del sitio.")
    return "\n".join(lines)


def _contains_any(message: str, keywords) -> bool:
    return any(keyword in message for keyword in keywords)


def get_bot_response(message: str) -> dict:
    """Return a dict with 'text', 'intent' and 'confidence' for the given message."""
    normalized = normalize_text(message)

    if not normalized:
        return {"text": FALLBACK_RESPONSE, "intent": "fallback", "confidence": 0.0}

    if _contains_any(normalized, GREETING_KEYWORDS):
        return {
            "text": "¡Hola! Soy el asistente virtual del CEA. ¿En qué puedo ayudarte hoy?",
            "intent": "greeting",
            "confidence": 1.0,
        }

    if _contains_any(normalized, HELP_KEYWORDS):
        return {"text": HELP_RESPONSE, "intent": "help", "confidence": 1.0}

    if _contains_any(normalized, ACTIVITIES_KEYWORDS):
        return {"text": _list_upcoming_activities(), "intent": "activities", "confidence": 0.95}

    content, score = _match_content(normalized)
    if content and score >= 0.55:
        return {"text": content.body, "intent": "content", "confidence": round(score, 2)}

    return {"text": FALLBACK_RESPONSE, "intent": "fallback", "confidence": round(score, 2)}
