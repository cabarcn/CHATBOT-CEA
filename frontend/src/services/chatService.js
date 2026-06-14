import { api } from "./api";

export async function sendMessage(message, sessionId) {
  const { data } = await api.post("/chatbot/message/", {
    message,
    session_id: sessionId || undefined,
  });
  return data;
}

export async function getChatHistory() {
  const { data } = await api.get("/chatbot/history/");
  return data;
}
