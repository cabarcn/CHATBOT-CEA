import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router-dom";

import ErrorAlert from "../Common/ErrorAlert";
import { registerUser } from "../../store/slices/authSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { validateRegisterForm } from "../../utils/validators";

const initialForm = {
  username: "",
  email: "",
  full_name: "",
  phone: "",
  password: "",
  password_confirm: "",
};

function Register() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { status, error } = useAppSelector((state) => state.auth);
  const [form, setForm] = useState(initialForm);
  const [formErrors, setFormErrors] = useState({});

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateRegisterForm(form);
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const result = await dispatch(registerUser(form));
    if (!result.error) {
      navigate("/");
    }
  };

  return (
    <Box sx={{ maxWidth: 480, mx: "auto", mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" component="h2" gutterBottom>
          Crear cuenta
        </Typography>
        <ErrorAlert message={error} />
        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            id="username"
            name="username"
            label="Usuario"
            value={form.username}
            onChange={handleChange}
            required
            fullWidth
            error={Boolean(formErrors.username)}
            helperText={formErrors.username}
          />
          <TextField
            id="email"
            name="email"
            label="Correo electrónico"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            fullWidth
            error={Boolean(formErrors.email)}
            helperText={formErrors.email}
          />
          <TextField
            id="full_name"
            name="full_name"
            label="Nombre completo"
            value={form.full_name}
            onChange={handleChange}
            required
            fullWidth
            error={Boolean(formErrors.full_name)}
            helperText={formErrors.full_name}
          />
          <TextField
            id="phone"
            name="phone"
            label="Teléfono"
            value={form.phone}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            id="password"
            name="password"
            label="Contraseña"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
            fullWidth
            error={Boolean(formErrors.password)}
            helperText={formErrors.password}
          />
          <TextField
            id="password_confirm"
            name="password_confirm"
            label="Confirmar contraseña"
            type="password"
            value={form.password_confirm}
            onChange={handleChange}
            required
            fullWidth
            error={Boolean(formErrors.password_confirm)}
            helperText={formErrors.password_confirm}
          />
          <Button type="submit" variant="contained" disabled={status === "loading"} fullWidth>
            {status === "loading" ? "Creando cuenta..." : "Crear cuenta"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default Register;
