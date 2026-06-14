import { api } from "./api";

export async function getActivities(params = {}) {
  const { data } = await api.get("/activities/", { params });
  return data;
}

export async function getActivity(slug) {
  const { data } = await api.get(`/activities/${slug}/`);
  return data;
}

export async function getCategories() {
  const { data } = await api.get("/activities/categories/");
  return data;
}

export async function createActivity(payload) {
  const { data } = await api.post("/activities/", payload);
  return data;
}

export async function updateActivity(slug, payload) {
  const { data } = await api.patch(`/activities/${slug}/`, payload);
  return data;
}

export async function deleteActivity(slug) {
  await api.delete(`/activities/${slug}/`);
}
