import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ErrorAlert from "../Common/ErrorAlert";
import { registerUser } from "../../store/slices/authSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { validateRegisterForm } from "../../utils/validators";

const initialForm = {
  username: "",
  email: "",
  first_name: "",
  last_name: "",
  password: "",
  password2: "",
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
    <div className="card" style={{ maxWidth: "480px", margin: "40px auto" }}>
      <h2>Crear cuenta</h2>
      <ErrorAlert message={error} />
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Usuario</label>
          <input id="username" name="username" value={form.username} onChange={handleChange} required />
          {formErrors.username && <span style={{ color: "var(--color-error)" }}>{formErrors.username}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="email">Correo electrónico</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
          {formErrors.email && <span style={{ color: "var(--color-error)" }}>{formErrors.email}</span>}
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="first_name">Nombre</label>
            <input id="first_name" name="first_name" value={form.first_name} onChange={handleChange} />
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label htmlFor="last_name">Apellido</label>
            <input id="last_name" name="last_name" value={form.last_name} onChange={handleChange} />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
          {formErrors.password && <span style={{ color: "var(--color-error)" }}>{formErrors.password}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="password2">Confirmar contraseña</label>
          <input
            id="password2"
            name="password2"
            type="password"
            value={form.password2}
            onChange={handleChange}
            required
          />
          {formErrors.password2 && <span style={{ color: "var(--color-error)" }}>{formErrors.password2}</span>}
        </div>
        <button type="submit" className="btn" disabled={status === "loading"} style={{ width: "100%" }}>
          {status === "loading" ? "Creando cuenta..." : "Crear cuenta"}
        </button>
      </form>
    </div>
  );
}

export default Register;
