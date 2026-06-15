import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2e7d32",
      dark: "#1b5e20",
      light: "#4c8c4a",
      lighter: "#81c784",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#0277bd",
      dark: "#01579b",
      light: "#0288d1",
      contrastText: "#ffffff",
    },
    background: {
      default: "#f8f9f8",
      paper: "#ffffff",
    },
    error: {
      main: "#d32f2f",
    },
    warning: {
      main: "#f57c00",
    },
    success: {
      main: "#388e3c",
    },
    info: {
      main: "#0277bd",
    },
    text: {
      primary: "#212121",
      secondary: "#757575",
      disabled: "#bdbdbd",
    },
    divider: "#e0e0e0",
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Segoe UI", Roboto, -apple-system, BlinkMacSystemFont, sans-serif',
    h1: {
      fontSize: "2.5rem",
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-0.5px",
    },
    h2: {
      fontSize: "2rem",
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: "-0.25px",
    },
    h3: {
      fontSize: "1.75rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: "1.5rem",
      fontWeight: 500,
      lineHeight: 1.5,
    },
    h5: {
      fontSize: "1.25rem",
      fontWeight: 500,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: "1rem",
      fontWeight: 600,
      lineHeight: 1.6,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
      letterSpacing: "0.2px",
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.57,
      letterSpacing: "0.15px",
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "0.25px",
      fontSize: "0.95rem",
    },
    caption: {
      fontSize: "0.75rem",
      lineHeight: 1.66,
      letterSpacing: "0.4px",
    },
  },
  components: {
    MuiAppBar: {
      defaultProps: {
        color: "primary",
        elevation: 1,
      },
      styleOverrides: {
        root: {
          backgroundColor: "#2e7d32",
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: "12px",
          padding: "10px 24px",
          fontSize: "0.95rem",
          fontWeight: 600,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.15)",
          },
        },
        contained: {
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.12)",
          "&:hover": {
            boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.15)",
          },
        },
        outlined: {
          borderWidth: "2px",
          "&:hover": {
            borderWidth: "2px",
          },
        },
        sizeLarge: {
          padding: "14px 32px",
          fontSize: "1rem",
        },
        sizeSmall: {
          padding: "6px 16px",
          fontSize: "0.875rem",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          border: "1px solid #f0f0f0",
          "&:hover": {
            boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.12)",
            transform: "translateY(-2px)",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          backgroundImage: "none",
        },
        elevation1: {
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
        },
        elevation2: {
          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.12)",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "small",
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "8px",
            transition: "all 0.3s",
            "&:hover fieldset": {
              borderColor: "#2e7d32",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#2e7d32",
              borderWidth: "2px",
            },
          },
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
        },
        standardError: {
          backgroundColor: "#ffebee",
          color: "#c62828",
          "& .MuiAlert-icon": {
            color: "#c62828",
          },
        },
        standardSuccess: {
          backgroundColor: "#e8f5e9",
          color: "#2e7d32",
          "& .MuiAlert-icon": {
            color: "#2e7d32",
          },
        },
        standardWarning: {
          backgroundColor: "#fff3e0",
          color: "#e65100",
          "& .MuiAlert-icon": {
            color: "#e65100",
          },
        },
        standardInfo: {
          backgroundColor: "#e3f2fd",
          color: "#0277bd",
          "& .MuiAlert-icon": {
            color: "#0277bd",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          fontSize: "0.875rem",
          fontWeight: 500,
        },
        outlined: {
          borderColor: "#e0e0e0",
          "&:hover": {
            backgroundColor: "#f5f5f5",
          },
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: "4px",
          height: "6px",
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: "12px",
          boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.15)",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRadius: "12px 0 0 12px",
        },
      },
    },
    MuiSnackbar: {
      styleOverrides: {
        root: {
          "& .MuiAlert-root": {
            borderRadius: "12px",
          },
        },
      },
    },
  },
  shadows: [
    "none",
    "0px 2px 8px rgba(0, 0, 0, 0.08)",
    "0px 4px 12px rgba(0, 0, 0, 0.12)",
    "0px 6px 16px rgba(0, 0, 0, 0.12)",
    "0px 8px 20px rgba(0, 0, 0, 0.14)",
    "0px 10px 24px rgba(0, 0, 0, 0.14)",
    "0px 12px 28px rgba(0, 0, 0, 0.15)",
    "0px 14px 32px rgba(0, 0, 0, 0.15)",
    "0px 16px 36px rgba(0, 0, 0, 0.16)",
    "0px 18px 40px rgba(0, 0, 0, 0.16)",
    "0px 20px 44px rgba(0, 0, 0, 0.17)",
    "0px 22px 48px rgba(0, 0, 0, 0.17)",
    "0px 24px 52px rgba(0, 0, 0, 0.18)",
    "0px 26px 56px rgba(0, 0, 0, 0.18)",
    "0px 28px 60px rgba(0, 0, 0, 0.19)",
    "0px 30px 64px rgba(0, 0, 0, 0.19)",
    "0px 32px 68px rgba(0, 0, 0, 0.20)",
    "0px 34px 72px rgba(0, 0, 0, 0.20)",
    "0px 36px 76px rgba(0, 0, 0, 0.21)",
    "0px 38px 80px rgba(0, 0, 0, 0.21)",
    "0px 40px 84px rgba(0, 0, 0, 0.22)",
    "0px 42px 88px rgba(0, 0, 0, 0.23)",
    "0px 44px 92px rgba(0, 0, 0, 0.23)",
    "0px 46px 96px rgba(0, 0, 0, 0.24)",
    "0px 48px 100px rgba(0, 0, 0, 0.24)",
  ],
});

export default theme;
