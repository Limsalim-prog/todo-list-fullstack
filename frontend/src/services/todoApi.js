const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || 'Terjadi kesalahan saat menghubungi server.');
  }

  return payload;
}

export function getTodos() {
  return request('/todos');
}

export function getTodoById(id) {
  return request(`/todos/${id}`);
}

export function createTodo(data) {
  return request('/todos', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function updateTodo(id, data) {
  return request(`/todos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export function deleteTodo(id) {
  return request(`/todos/${id}`, {
    method: 'DELETE',
  });
}
