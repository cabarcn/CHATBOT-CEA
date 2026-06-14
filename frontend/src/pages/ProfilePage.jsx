import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import ErrorAlert from "../components/Common/ErrorAlert";
import InscriptionList from "../components/Inscriptions/InscriptionList";
import { useAuth } from "../hooks/useAuth";
import { changePassword, updateProfile } from "../services/authService";

function ProfilePage() {
  const { user } = useAuth();
  const [profileForm, setProfileForm] = useState({
    full_name: user?.full_name || "",
    phone: user?.phone || "",
  });
  const [passwordForm, setPasswordForm] = useState({ old_password: "", new_password: "" });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleProfileChange = (e) => {
    setProfileForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePasswordChange = (e) => {
    setPasswordForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    try {
      await updateProfile(profileForm);
      setMessage("Perfil actualizado correctamente.");
    } catch (err) {
      setError(err.response?.data || { detail: "No se pudo actualizar el perfil." });
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    try {
      await changePassword(passwordForm);
      setMessage("Contraseña actualizada correctamente.");
      setPasswordForm({ old_password: "", new_password: "" });
    } catch (err) {
      setError(err.response?.data || { detail: "No se pudo actualizar la contraseña." });
    }
  };

  if (!user) return null;

  return (
    <div>
      <Typography variant="h4" component="h2" gutterBottom>
        Mi Perfil
      </Typography>
      {message && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {message}
        </Alert>
      )}
      <ErrorAlert message={error} />
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <Paper component="form" onSubmit={handleProfileSubmit} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Datos personales
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <TextField label="Nombre completo" name="full_name" value={profileForm.full_name} onChange={handleProfileChange} fullWidth />
              <TextField label="Teléfono" name="phone" value={profileForm.phone} onChange={handleProfileChange} fullWidth />
              <Button type="submit" variant="contained">
                Guardar cambios
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Paper component="form" onSubmit={handlePasswordSubmit} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Cambiar contraseña
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <TextField
                label="Contraseña actual"
                name="old_password"
                type="password"
                value={passwordForm.old_password}
                onChange={handlePasswordChange}
                required
                fullWidth
              />
              <TextField
                label="Nueva contraseña"
                name="new_password"
                type="password"
                value={passwordForm.new_password}
                onChange={handlePasswordChange}
                required
                fullWidth
              />
              <Button type="submit" variant="contained">
                Actualizar contraseña
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Box sx={{ mt: 4 }}>
        <InscriptionList />
      </Box>
    </div>
  );
}

export default ProfilePage;
