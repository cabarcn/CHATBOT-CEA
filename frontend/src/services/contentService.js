import { api } from "./api";

export async function getEducationalContent(params = {}) {
  const { data } = await api.get("/content/", { params });
  return data;
}
