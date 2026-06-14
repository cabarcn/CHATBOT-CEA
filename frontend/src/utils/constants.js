export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

export const ACCESS_TOKEN_KEY = "cea_access_token";
export const REFRESH_TOKEN_KEY = "cea_refresh_token";
export const CHAT_SESSION_KEY = "cea_chat_session";

export const ACTIVITY_STATUS_LABELS = {
  draft: "Borrador",
  published: "Publicada",
  cancelled: "Cancelada",
  finished: "Finalizada",
};

export const INSCRIPTION_STATUS_LABELS = {
  pending: "Pendiente",
  confirmed: "Confirmada",
  cancelled: "Cancelada",
  attended: "Asistió",
  no_show: "No asistió",
};
