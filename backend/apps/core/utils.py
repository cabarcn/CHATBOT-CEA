import unicodedata


def normalize_text(text: str) -> str:
    """Lowercase and strip accents/diacritics for fuzzy text matching."""
    if not text:
        return ""
    text = text.lower().strip()
    text = unicodedata.normalize("NFKD", text)
    return "".join(ch for ch in text if not unicodedata.combining(ch))


def slugify_keywords(keywords: str) -> list:
    """Split a comma-separated keyword string into a normalized list."""
    return [normalize_text(k) for k in keywords.split(",") if k.strip()]
