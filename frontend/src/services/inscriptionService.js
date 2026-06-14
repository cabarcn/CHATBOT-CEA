import { api } from "./api";

export async function getMyInscriptions(params = {}) {
  const { data } = await api.get("/inscriptions/", { params });
  return data;
}

export async function getInscription(id) {
  const { data } = await api.get(`/inscriptions/${id}/`);
  return data;
}

export async function createInscription(activityId) {
  const { data } = await api.post("/inscriptions/", { activity: activityId });
  return data;
}

export async function cancelInscription(id, reason) {
  const { data } = await api.post(`/inscriptions/${id}/cancel/`, reason ? { reason } : {});
  return data;
}

export async function markAttended(id) {
  const { data } = await api.post(`/inscriptions/${id}/mark_attended/`);
  return data;
}
