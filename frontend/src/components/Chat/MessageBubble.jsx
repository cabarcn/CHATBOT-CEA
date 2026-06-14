import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

function MessageBubble({ message }) {
  const isBot = message.sender === "bot";

  return (
    <Box sx={{ display: "flex", justifyContent: isBot ? "flex-start" : "flex-end", mb: 1 }}>
      <Paper
        elevation={isBot ? 0 : 2}
        variant={isBot ? "outlined" : "elevation"}
        sx={{
          maxWidth: "75%",
          px: 2,
          py: 1,
          bgcolor: isBot ? "background.paper" : "primary.main",
          color: isBot ? "text.primary" : "primary.contrastText",
          whiteSpace: "pre-wrap",
        }}
      >
        <Typography variant="body2">{message.text}</Typography>
        {message.intent && (
          <Typography variant="caption" sx={{ opacity: 0.7 }}>
            Intención: {message.intent}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}

export default MessageBubble;
