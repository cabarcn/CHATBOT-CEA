import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2e7d32",
      dark: "#1b5e20",
      light: "#4c8c4a",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#0277bd",
    },
    background: {
      default: "#f4f6f5",
      paper: "#ffffff",
    },
    error: {
      main: "#c62828",
    },
    success: {
      main: "#2e7d32",
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  },
  components: {
    MuiAppBar: {
      defaultProps: {
        color: "primary",
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },
  },
});

export default theme;
