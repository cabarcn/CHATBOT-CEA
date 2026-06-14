import { useState } from "react";

import ErrorAlert from "../components/Common/ErrorAlert";
import InscriptionList from "../components/Inscriptions/InscriptionList";
import { useAuth } from "../hooks/useAuth";
import { changePassword, updateProfile } from "../services/authService";

function ProfilePage() {
  const { user } = useAuth();
  const [profileForm, setProfileForm] = useState({
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    phone_number: user?.phone_number || "",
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
      <h2>Mi Perfil</h2>
      {message && <div className="alert alert-success">{message}</div>}
      <ErrorAlert message={error} />
      <div className="grid">
        <form className="card" onSubmit={handleProfileSubmit}>
          <h3>Datos personales</h3>
          <div className="form-group">
            <label htmlFor="first_name">Nombre</label>
            <input id="first_name" name="first_name" value={profileForm.first_name} onChange={handleProfileChange} />
          </div>
          <div className="form-group">
            <label htmlFor="last_name">Apellido</label>
            <input id="last_name" name="last_name" value={profileForm.last_name} onChange={handleProfileChange} />
          </div>
          <div className="form-group">
            <label htmlFor="phone_number">Teléfono</label>
            <input id="phone_number" name="phone_number" value={profileForm.phone_number} onChange={handleProfileChange} />
          </div>
          <button type="submit" className="btn">
            Guardar cambios
          </button>
        </form>

        <form className="card" onSubmit={handlePasswordSubmit}>
          <h3>Cambiar contraseña</h3>
          <div className="form-group">
            <label htmlFor="old_password">Contraseña actual</label>
            <input
              id="old_password"
              name="old_password"
              type="password"
              value={passwordForm.old_password}
              onChange={handlePasswordChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="new_password">Nueva contraseña</label>
            <input
              id="new_password"
              name="new_password"
              type="password"
              value={passwordForm.new_password}
              onChange={handlePasswordChange}
              required
            />
          </div>
          <button type="submit" className="btn">
            Actualizar contraseña
          </button>
        </form>
      </div>

      <div style={{ marginTop: "24px" }}>
        <InscriptionList />
      </div>
    </div>
  );
}

export default ProfilePage;
