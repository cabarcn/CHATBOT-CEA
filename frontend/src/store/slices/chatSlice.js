import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import * as chatService from "../../services/chatService";
import { CHAT_SESSION_KEY } from "../../utils/constants";

export const sendChatMessage = createAsyncThunk(
  "chat/sendMessage",
  async (message, { getState, rejectWithValue }) => {
    try {
      const { sessionId } = getState().chat;
      const data = await chatService.sendMessage(message, sessionId);
      if (data.session_id) {
        localStorage.setItem(CHAT_SESSION_KEY, data.session_id);
      }
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { detail: "No se pudo enviar el mensaje." });
    }
  }
);

const initialState = {
  sessionId: localStorage.getItem(CHAT_SESSION_KEY) || null,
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
      state.sessionId = null;
      localStorage.removeItem(CHAT_SESSION_KEY);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendChatMessage.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.sessionId = action.payload.session_id;
        state.messages.push({
          sender: "bot",
          text: action.payload.reply,
          intent: action.payload.intent,
          confidence: action.payload.confidence,
          created_at: new Date().toISOString(),
        });
      })
      .addCase(sendChatMessage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { addUserMessage, clearChat } = chatSlice.actions;
export default chatSlice.reducer;
