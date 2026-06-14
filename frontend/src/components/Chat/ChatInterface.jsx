import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";
import ErrorAlert from "../Common/ErrorAlert";
import { useChat } from "../../hooks/useChat";

function ChatInterface() {
  const { messages, status, error, send, reset } = useChat();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <Paper sx={{ display: "flex", flexDirection: "column", height: "70vh", p: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h5" component="h2">
          Asistente Virtual CEA
        </Typography>
        <Button variant="outlined" onClick={reset}>
          Nueva conversación
        </Button>
      </Box>
      <ErrorAlert message={error} />
      <Box sx={{ flex: 1, overflowY: "auto", py: 1 }}>
        {messages.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            ¡Hola! Soy el asistente virtual del CEA. Pregúntame sobre actividades, inscripciones o escribe
            &quot;ayuda&quot;.
          </Typography>
        )}
        {messages.map((message, index) => (
          <MessageBubble key={`${message.created_at}-${index}`} message={message} />
        ))}
        {status === "loading" && <MessageBubble message={{ sender: "bot", text: "Escribiendo..." }} />}
        <div ref={bottomRef} />
      </Box>
      <ChatInput onSend={send} disabled={status === "loading"} />
    </Paper>
  );
}

export default ChatInterface;
