import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

function LoadingSpinner({ label = "Cargando..." }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2, py: 2 }}>
      <CircularProgress size={24} aria-label={label} />
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
    </Box>
  );
}

export default LoadingSpinner;
