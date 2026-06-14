import { useEffect, useRef } from "react";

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
    <div className="card" style={{ display: "flex", flexDirection: "column", height: "70vh" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Asistente Virtual CEA</h2>
        <button type="button" className="btn btn-outline" onClick={reset}>
          Nueva conversación
        </button>
      </div>
      <ErrorAlert message={error} />
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
        {messages.length === 0 && (
          <p style={{ color: "var(--color-text-muted)" }}>
            ¡Hola! Soy el asistente virtual del CEA. Pregúntame sobre actividades, inscripciones o escribe
            &quot;ayuda&quot;.
          </p>
        )}
        {messages.map((message, index) => (
          <MessageBubble key={`${message.created_at}-${index}`} message={message} />
        ))}
        {status === "loading" && <MessageBubble message={{ sender: "bot", text: "Escribiendo..." }} />}
        <div ref={bottomRef} />
      </div>
      <ChatInput onSend={send} disabled={status === "loading"} />
    </div>
  );
}

export default ChatInterface;
