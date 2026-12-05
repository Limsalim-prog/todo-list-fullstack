export default function DeleteConfirmModal({
  todo,
  deleting,
  onCancel,
  onConfirm,
}) {
  if (!todo) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
      <div className="modal-card modal-card-sm">
        <h2 id="delete-modal-title" className="modal-title">
          Konfirmasi Hapus
        </h2>
        <p className="confirm-text">
          Apakah Anda yakin ingin menghapus todo{' '}
          <strong>&ldquo;{todo.title}&rdquo;</strong>?
        </p>
        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-secondary btn-full"
            onClick={onCancel}
            disabled={deleting}
          >
            Batal
          </button>
          <button
            type="button"
            className="btn btn-danger btn-full"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? 'Menghapus...' : 'Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
}
