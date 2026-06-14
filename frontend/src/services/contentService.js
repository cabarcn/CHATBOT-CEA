import { api } from "./api";

export async function getFAQs(params = {}) {
  const { data } = await api.get("/content/faqs/", { params });
  return data;
}

export async function getAnnouncements() {
  const { data } = await api.get("/content/announcements/");
  return data;
}
