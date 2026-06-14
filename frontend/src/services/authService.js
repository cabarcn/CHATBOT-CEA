import { api } from "./api";
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from "../utils/constants";

export async function login(username, password) {
  const { data } = await api.post("/auth/token/", { username, password });
  localStorage.setItem(ACCESS_TOKEN_KEY, data.access);
  localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh);
  const user = await fetchProfile();
  return user;
}

export async function register(payload) {
  const { data } = await api.post("/users/register/", payload);
  localStorage.setItem(ACCESS_TOKEN_KEY, data.access);
  localStorage.setItem(REFRESH_TOKEN_KEY, data.refresh);
  return data.user;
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
  const { data } = await api.post("/users/change-password/", payload);
  return data;
}

export function logout() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem(ACCESS_TOKEN_KEY));
}
