export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPassword(password) {
  return typeof password === "string" && password.length >= 8;
}

export function validateRegisterForm(values) {
  const errors = {};
  if (!values.username || values.username.trim().length < 3) {
    errors.username = "El nombre de usuario debe tener al menos 3 caracteres.";
  }
  if (!isValidEmail(values.email || "")) {
    errors.email = "Ingresa un correo electrónico válido.";
  }
  if (!isValidPassword(values.password || "")) {
    errors.password = "La contraseña debe tener al menos 8 caracteres.";
  }
  if (values.password !== values.password2) {
    errors.password2 = "Las contraseñas no coinciden.";
  }
  return errors;
}
