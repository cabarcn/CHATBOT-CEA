import { useState } from "react";

function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onSend(value.trim());
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Escribe tu mensaje..."
        style={{
          flex: 1,
          padding: "10px",
          borderRadius: "var(--radius)",
          border: "1px solid var(--color-border)",
        }}
        disabled={disabled}
      />
      <button type="submit" className="btn" disabled={disabled || !value.trim()}>
        Enviar
      </button>
    </form>
  );
}

export default ChatInput;
