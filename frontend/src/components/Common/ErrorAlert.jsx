import Alert from "@mui/material/Alert";

function ErrorAlert({ message }) {
  if (!message) return null;
  let text = message;
  if (typeof message !== "string") {
    text = message.detail || message.message || JSON.stringify(message);
  }
  return (
    <Alert severity="error" sx={{ mb: 2 }}>
      {text}
    </Alert>
  );
}

export default ErrorAlert;
