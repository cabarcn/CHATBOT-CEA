function MessageBubble({ message }) {
  const isBot = message.sender === "bot";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isBot ? "flex-start" : "flex-end",
        marginBottom: "8px",
      }}
    >
      <div
        style={{
          maxWidth: "75%",
          padding: "10px 14px",
          borderRadius: "var(--radius)",
          backgroundColor: isBot ? "var(--color-surface)" : "var(--color-primary)",
          color: isBot ? "var(--color-text)" : "#fff",
          border: isBot ? "1px solid var(--color-border)" : "none",
          whiteSpace: "pre-wrap",
        }}
      >
        {message.text}
      </div>
    </div>
  );
}

export default MessageBubble;
