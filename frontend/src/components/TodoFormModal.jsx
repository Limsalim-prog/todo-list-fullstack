import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  title: '',
  description: '',
  status: 'to-do',
  priority: 'low',
  deadline: '',
};

export default function TodoFormModal({
  isOpen,
  mode = 'create',
  initialData = null,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    if (mode === 'edit' && initialData) {
      setForm({
        title: initialData.title || '',
        description: initialData.description || '',
        status: initialData.status || 'to-do',
        priority: initialData.priority || 'low',
        deadline: initialData.deadline || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [isOpen, mode, initialData]);

  if (!isOpen) return null;

  const isEdit = mode === 'edit';
  const modalTitle = isEdit ? 'Update Todo' : 'Tambah Todo';
  const submitLabel = isEdit ? 'Update' : 'Tambah';

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.title.trim()) {
      setError('Judul wajib diisi.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status,
        priority: form.priority,
        deadline: form.deadline,
      });
    } catch (err) {
      setError(err.message || 'Gagal menyimpan todo.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="todo-modal-title">
      <div className="modal-card">
        <h2 id="todo-modal-title" className="modal-title">
          {modalTitle}
        </h2>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="todo-title" className="form-label">
              Judul
            </label>
            <input
              id="todo-title"
              name="title"
              type="text"
              className="form-control"
              value={form.title}
              onChange={handleChange}
              placeholder="Masukkan judul tugas"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="todo-description" className="form-label">
              Deskripsi
            </label>
            <textarea
              id="todo-description"
              name="description"
              rows={3}
              className="form-control form-textarea"
              value={form.description}
              onChange={handleChange}
              placeholder="Masukkan deskripsi tugas"
            />
          </div>

          <div className="form-row-two">
            <div className="form-group">
              <label htmlFor="todo-status" className="form-label">
                Status
              </label>
              <select
                id="todo-status"
                name="status"
                className="form-control"
                value={form.status}
                onChange={handleChange}
              >
                <option value="to-do">to-do</option>
                <option value="in progress">in progress</option>
                <option value="done">done</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="todo-priority" className="form-label">
                Prioritas
              </label>
              <select
                id="todo-priority"
                name="priority"
                className="form-control"
                value={form.priority}
                onChange={handleChange}
              >
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="todo-deadline" className="form-label">
              Deadline
            </label>
            <input
              id="todo-deadline"
              name="deadline"
              type="date"
              className="form-control"
              value={form.deadline}
              onChange={handleChange}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-danger btn-full"
              onClick={onClose}
              disabled={submitting}
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-primary btn-full"
              disabled={submitting}
            >
              {submitting ? 'Menyimpan...' : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
