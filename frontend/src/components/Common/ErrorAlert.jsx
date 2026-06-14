function ErrorAlert({ message }) {
  if (!message) return null;
  const text = typeof message === "string" ? message : message.detail || JSON.stringify(message);
  return <div className="alert alert-error">{text}</div>;
}

export default ErrorAlert;
