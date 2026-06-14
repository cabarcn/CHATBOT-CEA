import { api } from "./api";

export async function getActivities(params = {}) {
  const { data } = await api.get("/activities/", { params });
  return data;
}

export async function getActivity(id) {
  const { data } = await api.get(`/activities/${id}/`);
  return data;
}

export async function createActivity(payload) {
  const { data } = await api.post("/activities/", payload);
  return data;
}

export async function updateActivity(id, payload) {
  const { data } = await api.patch(`/activities/${id}/`, payload);
  return data;
}

export async function deleteActivity(id) {
  await api.delete(`/activities/${id}/`);
}
