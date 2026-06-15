import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";

import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";
import ErrorAlert from "../Common/ErrorAlert";
import { useChat } from "../../hooks/useChat";

function ChatInterface() {
  const { messages, status, error, send, reset } = useChat();
  const bottomRef = useRef(null);

  const suggestedQuestions = [
    "¿Cuáles son las próximas actividades?",
    "¿Cómo me inscribo a una actividad?",
    "¿Qué es compostaje?",
    "¿Cómo ahorrar agua?",
    "Ayuda",
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSuggestedQuestion = (question) => {
    send(question);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "calc(100vh - 240px)",
        minHeight: "500px",
        maxHeight: "800px",
      }}
    >
      <Paper
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          p: 3,
          borderRadius: "12px",
          background: "#ffffff",
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
            pb: 2,
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <Box>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 700, color: "#1b5e20" }}>
              Asistente Virtual CEA
            </Typography>
            <Typography variant="caption" sx={{ color: "#999" }}>
              Disponible 24/7 para ayudarte
            </Typography>
          </Box>
          <Button
            variant="outlined"
            size="small"
            onClick={reset}
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Nueva conversación
          </Button>
        </Box>

        {/* Error Alert */}
        {error && <ErrorAlert message={error} />}

        {/* Messages Container */}
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            py: 2,
            px: 1,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            "&::-webkit-scrollbar": {
              width: "6px",
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: "#f0f0f0",
              borderRadius: "4px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#ccc",
              borderRadius: "4px",
              "&:hover": {
                backgroundColor: "#999",
              },
            },
          }}
        >
          {/* Initial Message */}
          {messages.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 4 }}>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600, color: "#1b5e20" }}>
                Bienvenido al Asistente del CEA
              </Typography>
              <Typography variant="body2" sx={{ color: "#666", mb: 3, lineHeight: 1.6 }}>
                Pregúntame sobre actividades, inscripciones, educación ambiental o cualquier
                información del Centro de Extensión Ambiental. Puedo ayudarte 24/7.
              </Typography>

              {/* Suggested Questions */}
              <Box sx={{ mt: 4 }}>
                <Typography variant="body2" sx={{ mb: 2, color: "#999", fontWeight: 600 }}>
                  Preguntas sugeridas:
                </Typography>
                <Stack direction="column" spacing={1.5}>
                  {suggestedQuestions.map((question, idx) => (
                    <Chip
                      key={idx}
                      label={question}
                      onClick={() => handleSuggestedQuestion(question)}
                      sx={{
                        backgroundColor: "#f1f8f6",
                        color: "#1b5e20",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        py: 2.5,
                        border: "1px solid #d4e8e3",
                        cursor: "pointer",
                        transition: "all 0.3s",
                        "&:hover": {
                          backgroundColor: "#2e7d32",
                          color: "#ffffff",
                          border: "1px solid #2e7d32",
                          transform: "translateY(-2px)",
                          boxShadow: "0px 4px 12px rgba(46, 125, 50, 0.2)",
                        },
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </Box>
          ) : (
            /* Messages */
            messages.map((message, index) => (
              <MessageBubble
                key={`${message.created_at || index}-${index}`}
                message={message}
              />
            ))
          )}

          {/* Loading Indicator */}
          {status === "loading" && (
            <Box sx={{ display: "flex", gap: 1, alignItems: "flex-end" }}>
              <Box
                sx={{
                  backgroundColor: "#f0f0f0",
                  borderRadius: "12px",
                  px: 2,
                  py: 1.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <CircularProgress size={16} />
                <Typography variant="body2" sx={{ color: "#666" }}>
                  Escribiendo...
                </Typography>
              </Box>
            </Box>
          )}

          <div ref={bottomRef} />
        </Box>

        {/* Input */}
        <Box sx={{ mt: 2, pt: 2, borderTop: "1px solid #f0f0f0" }}>
          <ChatInput onSend={send} disabled={status === "loading"} />
        </Box>
      </Paper>
    </Box>
  );
}

export default ChatInterface;
