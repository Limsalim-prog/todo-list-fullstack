const { db } = require('../config/db');

const VALID_PRIORITIES = ['low', 'medium', 'high'];
const VALID_STATUSES = ['to-do', 'in progress', 'done'];
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function validateTodoPayload(body, existing = null) {
  const title =
    body.title !== undefined
      ? String(body.title).trim()
      : existing?.title ?? '';

  if (!title) {
    return { error: 'Judul (title) wajib diisi.' };
  }

  const description =
    body.description !== undefined
      ? String(body.description).trim()
      : existing?.description ?? '';

  const priority =
    body.priority !== undefined
      ? String(body.priority).trim().toLowerCase()
      : existing?.priority ?? 'low';

  if (!VALID_PRIORITIES.includes(priority)) {
    return {
      error: `Priority tidak valid. Gunakan salah satu: ${VALID_PRIORITIES.join(', ')}.`,
    };
  }

  const status =
    body.status !== undefined
      ? String(body.status).trim().toLowerCase()
      : existing?.status ?? 'to-do';

  if (!VALID_STATUSES.includes(status)) {
    return {
      error: `Status tidak valid. Gunakan salah satu: ${VALID_STATUSES.join(', ')}.`,
    };
  }

  const deadline =
    body.deadline !== undefined
      ? String(body.deadline).trim()
      : existing?.deadline ?? '';

  if (deadline && !DATE_PATTERN.test(deadline)) {
    return { error: 'Format deadline harus YYYY-MM-DD.' };
  }

  return {
    data: { title, description, priority, deadline, status },
  };
}

async function getAllTodos(req, res, next) {
  try {
    const todos = await db.findAll();
    return res.json(todos);
  } catch (err) {
    return next(err);
  }
}

async function getTodoById(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'ID todo tidak valid.' });
    }

    const todo = await db.findById(id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo tidak ditemukan.' });
    }

    return res.json(todo);
  } catch (err) {
    return next(err);
  }
}

async function createTodo(req, res, next) {
  try {
    const { error, data } = validateTodoPayload(req.body || {});
    if (error) {
      return res.status(400).json({ message: error });
    }

    const created = await db.create(data);
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
}

async function updateTodo(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'ID todo tidak valid.' });
    }

    const existing = await db.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Todo tidak ditemukan.' });
    }

    const { error, data } = validateTodoPayload(req.body || {}, existing);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const updated = await db.update(id, data);
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

async function deleteTodo(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'ID todo tidak valid.' });
    }

    const existing = await db.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Todo tidak ditemukan.' });
    }

    await db.remove(id);
    return res.json({
      message: 'Todo berhasil dihapus.',
      id,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};
