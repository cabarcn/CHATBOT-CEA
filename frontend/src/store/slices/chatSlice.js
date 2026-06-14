import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import * as chatService from "../../services/chatService";
import { CHAT_SESSION_KEY } from "../../utils/constants";

export const sendChatMessage = createAsyncThunk(
  "chat/sendMessage",
  async (message, { getState, rejectWithValue }) => {
    try {
      const { sessionKey } = getState().chat;
      const data = await chatService.sendMessage(message, sessionKey);
      localStorage.setItem(CHAT_SESSION_KEY, data.session_key);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { detail: "No se pudo enviar el mensaje." });
    }
  }
);

const initialState = {
  sessionKey: localStorage.getItem(CHAT_SESSION_KEY) || "",
  messages: [],
  status: "idle",
  error: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addUserMessage(state, action) {
      state.messages.push({ sender: "user", text: action.payload, created_at: new Date().toISOString() });
    },
    clearChat(state) {
      state.messages = [];
      state.sessionKey = "";
      localStorage.removeItem(CHAT_SESSION_KEY);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendChatMessage.pending, (state) => {
        state.status = "loading";
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.sessionKey = action.payload.session_key;
        state.messages.push(action.payload.reply);
      })
      .addCase(sendChatMessage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { addUserMessage, clearChat } = chatSlice.actions;
export default chatSlice.reducer;
