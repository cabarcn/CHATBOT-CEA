import { api } from "./api";

export async function getQueryReports() {
  const { data } = await api.get("/admin/reports/queries/");
  return data;
}

export async function getActivityReports() {
  const { data } = await api.get("/admin/reports/activities/");
  return data;
}

export async function getInscriptionReports() {
  const { data } = await api.get("/admin/reports/inscriptions/");
  return data;
}

export function getExportUrl(format = "csv") {
  return `/admin/reports/export/?format=${format}`;
}
