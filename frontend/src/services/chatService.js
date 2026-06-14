import { api } from "./api";

export async function sendMessage(message, sessionKey) {
  const { data } = await api.post("/chatbot/message/", {
    message,
    session_key: sessionKey || "",
  });
  return data;
}

export async function getConversationHistory(sessionKey) {
  const { data } = await api.get(`/chatbot/conversations/${sessionKey}/`);
  return data;
}
