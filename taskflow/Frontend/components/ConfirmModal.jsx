export default function ConfirmModal({ open, title, message, confirmText = 'Excluir', onCancel, onConfirm, loading = false }) {
  if (!open) return null
  return (
    <div className="modal-overlay open" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onCancel() }}>
      <div className="modal-container confirm-modal" role="dialog" aria-modal="true" aria-labelledby="confirmModalTitle">
        <div className="modal-header"><h2 className="modal-title" id="confirmModalTitle">{title}</h2></div>
        <div className="modal-body"><p className="confirm-message">{message}</p></div>
        <div className="modal-footer"><button type="button" className="btn-secondary" onClick={onCancel}>Cancelar</button><button type="button" className="btn-danger" onClick={onConfirm} disabled={loading}>{loading ? 'Aguarde...' : confirmText}</button></div>
      </div>
    </div>
  )
}
