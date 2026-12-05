import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTodo, deleteTodo, getTodos } from '../services/todoApi';
import TodoFormModal from '../components/TodoFormModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import Toast from '../components/Toast';

export default function TodoListPage() {
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  function showToast(message, type = 'success') {
    setToast({ message, type });
  }

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  async function loadTodos() {
    setLoading(true);
    setError('');
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message || 'Gagal memuat daftar todo.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTodos();
  }, []);

  async function handleCreateTodo(formData) {
    const created = await createTodo(formData);
    setTodos((prev) => [...prev, created]);
    setIsAddOpen(false);
    showToast('Todo berhasil ditambahkan.');
  }

  async function handleConfirmDelete() {
    if (!todoToDelete) return;
    setDeleting(true);
    try {
      await deleteTodo(todoToDelete.id);
      setTodos((prev) => prev.filter((item) => item.id !== todoToDelete.id));
      setTodoToDelete(null);
      showToast('Todo berhasil dihapus.');
    } catch (err) {
      showToast(err.message || 'Gagal menghapus todo.', 'error');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="page-title">Todo List</h1>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setIsAddOpen(true)}
        >
          Tambah Todo
        </button>
      </header>

      {loading ? (
        <div className="state-box">Memuat data todo...</div>
      ) : error ? (
        <div className="state-box state-error">
          <p>{error}</p>
          <button type="button" className="btn btn-primary" onClick={loadTodos}>
            Coba Lagi
          </button>
        </div>
      ) : todos.length === 0 ? (
        <div className="state-box">
          Belum ada todo. Klik tombol <strong>Tambah Todo</strong> untuk membuat tugas baru.
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="todo-table">
            <thead>
              <tr>
                <th>Judul</th>
                <th>Status</th>
                <th>Prioritas</th>
                <th>Deadline</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {todos.map((todo) => (
                <tr key={todo.id}>
                  <td className="col-title" title={todo.title}>
                    {todo.title}
                  </td>
                  <td>{todo.status}</td>
                  <td>{todo.priority}</td>
                  <td>{todo.deadline || '-'}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="icon-btn icon-btn-primary"
                        aria-label={`Lihat detail ${todo.title}`}
                        title="Lihat Detail"
                        onClick={() => navigate(`/todo/${todo.id}`)}
                      >
                        <EyeIcon />
                      </button>
                      <button
                        type="button"
                        className="icon-btn icon-btn-danger"
                        aria-label={`Hapus ${todo.title}`}
                        title="Hapus"
                        onClick={() => setTodoToDelete(todo)}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <TodoFormModal
        isOpen={isAddOpen}
        mode="create"
        onClose={() => setIsAddOpen(false)}
        onSubmit={handleCreateTodo}
      />

      <DeleteConfirmModal
        todo={todoToDelete}
        deleting={deleting}
        onCancel={() => setTodoToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast toast={toast} />
    </div>
  );
}

function EyeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </svg>
  );
}
