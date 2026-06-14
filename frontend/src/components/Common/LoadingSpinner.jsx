function LoadingSpinner({ label = "Cargando..." }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "16px" }}>
      <span className="spinner" role="status" aria-label={label} />
      <span>{label}</span>
    </div>
  );
}

export default LoadingSpinner;
