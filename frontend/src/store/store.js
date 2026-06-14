import { configureStore } from "@reduxjs/toolkit";

import activityReducer from "./slices/activitySlice";
import authReducer from "./slices/authSlice";
import chatReducer from "./slices/chatSlice";
import inscriptionReducer from "./slices/inscriptionSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    activities: activityReducer,
    chat: chatReducer,
    inscriptions: inscriptionReducer,
    ui: uiReducer,
  },
});
