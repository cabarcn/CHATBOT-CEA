export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

export const ACCESS_TOKEN_KEY = "cea_access_token";
export const REFRESH_TOKEN_KEY = "cea_refresh_token";
export const CHAT_SESSION_KEY = "cea_chat_session";

export const ACTIVITY_TYPE_LABELS = {
  workshop: "Taller",
  guided_tour: "Visita guiada",
  webinar: "Webinar",
  talk: "Charla",
  exhibition: "Exposición",
};

export const TARGET_AUDIENCE_LABELS = {
  ninos: "Niños",
  adolescentes: "Adolescentes",
  adultos: "Adultos",
  profesores: "Profesores",
  familias: "Familias",
  todos: "Todos",
};

export const INSCRIPTION_STATUS_LABELS = {
  pending: "Pendiente",
  confirmed: "Confirmada",
  cancelled: "Cancelada",
  attended: "Asistió",
  no_show: "No asistió",
};

export const INSCRIPTION_STATUS_COLORS = {
  pending: "warning",
  confirmed: "success",
  cancelled: "default",
  attended: "primary",
  no_show: "error",
};
