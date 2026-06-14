import ConfirmDialog from "../Common/ConfirmDialog";

function ConfirmationModal({ open, inscription, onConfirm, onCancel }) {
  if (!inscription) return null;

  return (
    <ConfirmDialog
      open={open}
      title="Cancelar inscripción"
      message={`¿Estás seguro de que deseas cancelar tu inscripción a "${inscription.activity?.title}"?`}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
}

export default ConfirmationModal;
