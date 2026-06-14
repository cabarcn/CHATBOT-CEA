import { api } from "./api";
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from "../utils/constants";

function persistTokens(data) {
  localStorage.setItem(ACCESS_TOKEN_KEY, data.access);
  localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh);
}

export async function login(payload) {
  const { data } = await api.post("/auth/login/", payload);
  persistTokens(data);
  return data.user;
}

export async function register(payload) {
  const { data } = await api.post("/auth/register/", payload);
  persistTokens(data);
  return data.user;
}

export async function logoutRequest() {
  const refresh = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refresh) return;
  try {
    await api.post("/auth/logout/", { refresh });
  } catch {
    // ignore network errors on logout
  }
}

export async function fetchProfile() {
  const { data } = await api.get("/users/me/");
  return data;
}

export async function updateProfile(payload) {
  const { data } = await api.patch("/users/me/", payload);
  return data;
}

export async function changePassword(payload) {
  const { data } = await api.post("/users/me/change-password/", payload);
  return data;
}

export async function getNotificationPreferences() {
  const { data } = await api.get("/users/me/notification-preferences/");
  return data;
}

export async function updateNotificationPreferences(payload) {
  const { data } = await api.post("/users/me/notification-preferences/", payload);
  return data;
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem(ACCESS_TOKEN_KEY));
}
