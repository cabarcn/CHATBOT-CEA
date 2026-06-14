import { api } from "./api";

export async function getMyInscriptions() {
  const { data } = await api.get("/inscriptions/");
  return data;
}

export async function createInscription(activityId) {
  const { data } = await api.post("/inscriptions/", { activity_id: activityId });
  return data;
}

export async function cancelInscription(id) {
  const { data } = await api.post(`/inscriptions/${id}/cancel/`);
  return data;
}

export async function setInscriptionStatus(id, status) {
  const { data } = await api.patch(`/inscriptions/${id}/set_status/`, { status });
  return data;
}
