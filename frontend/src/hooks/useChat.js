import { useCallback } from "react";

import { addUserMessage, clearChat, sendChatMessage } from "../store/slices/chatSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export function useChat() {
  const dispatch = useAppDispatch();
  const { messages, status, error, sessionKey } = useAppSelector((state) => state.chat);

  const send = useCallback(
    (text) => {
      if (!text || !text.trim()) return;
      dispatch(addUserMessage(text));
      dispatch(sendChatMessage(text));
    },
    [dispatch]
  );

  const reset = useCallback(() => dispatch(clearChat()), [dispatch]);

  return { messages, status, error, sessionKey, send, reset };
}
