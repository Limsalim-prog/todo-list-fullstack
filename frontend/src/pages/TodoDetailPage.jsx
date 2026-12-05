import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTodoById, updateTodo } from '../services/todoApi';
import TodoFormModal from '../components/TodoFormModal';
import Toast from '../components/Toast';

export default function TodoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    let active = true;

    async function fetchDetail() {
      setLoading(true);
      setError('');
      try {
        const data = await getTodoById(id);
        if (active) setTodo(data);
      } catch (err) {
        if (active) setError(err.message || 'Todo tidak ditemukan.');
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchDetail();
    return () => {
      active = false;
    };
  }, [id]);

  async function handleUpdateTodo(formData) {
    const updated = await updateTodo(id, formData);
    setTodo(updated);
    setIsEditOpen(false);
    setToast({ message: 'Todo berhasil diperbarui.', type: 'success' });
  }

  return (
    <div className="detail-page">
      {loading ? (
        <div className="detail-card state-box">Memuat detail todo...</div>
      ) : error || !todo ? (
        <div className="detail-card state-box state-error">
          <p>{error || 'Todo tidak ditemukan.'}</p>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => navigate('/')}
          >
            Kembali
          </button>
        </div>
      ) : (
        <div className="detail-card">
          <div className="detail-grid">
            <div className="detail-col-main">
              <div className="detail-field">
                <h2 className="detail-label">Judul</h2>
                <p className="detail-value">{todo.title}</p>
              </div>
              <div className="detail-field">
                <h2 className="detail-label">Deskripsi</h2>
                <p className="detail-value detail-description">
                  {todo.description || '-'}
                </p>
              </div>
            </div>

            <div className="detail-col-meta">
              <div className="detail-field">
                <h2 className="detail-label">Status</h2>
                <p className="detail-value">{todo.status}</p>
              </div>
              <div className="detail-field">
                <h2 className="detail-label">Prioritas</h2>
                <p className="detail-value">{todo.priority}</p>
              </div>
              <div className="detail-field">
                <h2 className="detail-label">Deadline</h2>
                <p className="detail-value">{todo.deadline || '-'}</p>
              </div>
            </div>
          </div>

          <div className="detail-actions">
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => navigate('/')}
            >
              Kembali
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIsEditOpen(true)}
            >
              Update
            </button>
          </div>
        </div>
      )}

      <TodoFormModal
        isOpen={isEditOpen}
        mode="edit"
        initialData={todo}
        onClose={() => setIsEditOpen(false)}
        onSubmit={handleUpdateTodo}
      />

      <Toast toast={toast} />
    </div>
  );
}
