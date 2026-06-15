import { useSelector, useDispatch } from "react-redux";
import { Snackbar, Alert } from "@mui/material";
import { clearToast } from "../../store/slices/uiSlice";

export default function GlobalNotification() {
  const dispatch = useDispatch();
  const { toast } = useSelector((state) => state.ui);

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    dispatch(clearToast());
  };

  const autoHideDuration = toast?.type === "error" ? 6000 : 4000;

  return (
    <Snackbar
      open={!!toast}
      autoHideDuration={autoHideDuration}
      onClose={handleClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
    >
      <Alert
        onClose={handleClose}
        severity={toast?.type || "info"}
        sx={{
          width: "100%",
          boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.15)",
          borderRadius: "12px",
        }}
      >
        {toast?.message}
      </Alert>
    </Snackbar>
  );
}
