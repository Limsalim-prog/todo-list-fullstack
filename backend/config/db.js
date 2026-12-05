const fs = require('fs');
const path = require('path');

const SEED_TODOS = [
  {
    title: 'Mengerjakan Proyek Computer Vision',
    description:
      'Menyelesaikan proyek akhir computer vision tentang deteksi penggunaan helm',
    priority: 'high',
    deadline: '2026-10-11',
    status: 'in progress',
  },
  {
    title: 'Mempelajari Dasar Zustand',
    description:
      'Memahami konsep state management ringan menggunakan Zustand pada aplikasi React',
    priority: 'low',
    deadline: '2026-11-25',
    status: 'in progress',
  },
  {
    title: 'Membuat Website Portfolio',
    description:
      'Merancang dan membangun website portfolio pribadi dengan tampilan responsif',
    priority: 'low',
    deadline: '2026-10-20',
    status: 'in progress',
  },
  {
    title: 'Mempelajari React Hooks',
    description:
      'Mendalami penggunaan useState, useEffect, useContext, dan custom hooks di React',
    priority: 'low',
    deadline: '2026-10-11',
    status: 'to-do',
  },
];

function formatDateValue(value) {
  if (!value) return '';
  if (value instanceof Date) {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, '0');
    const day = String(value.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  return String(value);
}

function normalizeTodo(row) {
  if (!row) return null;
  return {
    id: Number(row.id),
    title: row.title,
    description: row.description ?? '',
    priority: row.priority,
    deadline: formatDateValue(row.deadline),
    status: row.status,
  };
}

function createSqliteAdapter() {
  const { DatabaseSync } = require('node:sqlite');
  const configuredPath = process.env.DB_PATH || './database/todos.db';
  const dbPath = path.isAbsolute(configuredPath)
    ? configuredPath
    : path.resolve(__dirname, '..', configuredPath);

  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const sqlite = new DatabaseSync(dbPath);
  sqlite.exec('PRAGMA journal_mode = WAL;');

  let initialized = false;

  async function init() {
    if (initialized) return;

    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        priority TEXT NOT NULL DEFAULT 'low' CHECK (priority IN ('low', 'medium', 'high')),
        deadline TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'to-do' CHECK (status IN ('to-do', 'in progress', 'done'))
      );
    `);

    const { total } = sqlite.prepare('SELECT COUNT(*) AS total FROM todos').get();
    if (total === 0) {
      const insert = sqlite.prepare(`
        INSERT INTO todos (title, description, priority, deadline, status)
        VALUES (?, ?, ?, ?, ?)
      `);
      sqlite.exec('BEGIN');
      try {
        for (const todo of SEED_TODOS) {
          insert.run(
            todo.title,
            todo.description,
            todo.priority,
            todo.deadline,
            todo.status
          );
        }
        sqlite.exec('COMMIT');
        console.log(`[DB] Seeded ${SEED_TODOS.length} initial todos into ${dbPath}`);
      } catch (err) {
        sqlite.exec('ROLLBACK');
        throw err;
      }
    }

    initialized = true;
  }

  return {
    driver: 'sqlite',
    location: dbPath,
    raw: sqlite,
    init,
    async findAll() {
      await init();
      return sqlite
        .prepare('SELECT * FROM todos ORDER BY id ASC')
        .all()
        .map(normalizeTodo);
    },
    async findById(id) {
      await init();
      const row = sqlite.prepare('SELECT * FROM todos WHERE id = ?').get(id);
      return normalizeTodo(row);
    },
    async create(data) {
      await init();
      const result = sqlite
        .prepare(
          `INSERT INTO todos (title, description, priority, deadline, status)
           VALUES (?, ?, ?, ?, ?)`
        )
        .run(
          data.title,
          data.description,
          data.priority,
          data.deadline,
          data.status
        );
      const row = sqlite
        .prepare('SELECT * FROM todos WHERE id = ?')
        .get(Number(result.lastInsertRowid));
      return normalizeTodo(row);
    },
    async update(id, data) {
      await init();
      sqlite
        .prepare(
          `UPDATE todos
           SET title = ?, description = ?, priority = ?, deadline = ?, status = ?
           WHERE id = ?`
        )
        .run(
          data.title,
          data.description,
          data.priority,
          data.deadline,
          data.status,
          id
        );
      const row = sqlite.prepare('SELECT * FROM todos WHERE id = ?').get(id);
      return normalizeTodo(row);
    },
    async remove(id) {
      await init();
      const result = sqlite.prepare('DELETE FROM todos WHERE id = ?').run(id);
      return result.changes > 0;
    },
    async close() {
      sqlite.close();
    },
  };
}

function createPostgresAdapter(connectionString) {
  const { Pool } = require('pg');
  const isLocal =
    connectionString.includes('localhost') ||
    connectionString.includes('127.0.0.1');
  const useSsl =
    process.env.DB_SSL === 'true' || (!isLocal && process.env.DB_SSL !== 'false');

  const pool = new Pool({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : false,
  });

  let initPromise = null;

  async function init() {
    if (initPromise) return initPromise;

    initPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS todos (
          id SERIAL PRIMARY KEY,
          title TEXT NOT NULL,
          description TEXT NOT NULL DEFAULT '',
          priority VARCHAR(20) NOT NULL DEFAULT 'low' CHECK (priority IN ('low', 'medium', 'high')),
          deadline VARCHAR(20) NOT NULL DEFAULT '',
          status VARCHAR(20) NOT NULL DEFAULT 'to-do' CHECK (status IN ('to-do', 'in progress', 'done'))
        );
      `);

      const { rows } = await pool.query('SELECT COUNT(*)::int AS total FROM todos');
      if (rows[0].total === 0) {
        for (const todo of SEED_TODOS) {
          await pool.query(
            `INSERT INTO todos (title, description, priority, deadline, status)
             VALUES ($1, $2, $3, $4, $5)`,
            [
              todo.title,
              todo.description,
              todo.priority,
              todo.deadline,
              todo.status,
            ]
          );
        }
        console.log(`[DB] Seeded ${SEED_TODOS.length} initial todos into PostgreSQL/Supabase`);
      }
    })();

    return initPromise;
  }

  return {
    driver: 'postgres',
    location: connectionString.replace(/:([^:@]+)@/, ':****@'),
    raw: pool,
    init,
    async findAll() {
      await init();
      const { rows } = await pool.query('SELECT * FROM todos ORDER BY id ASC');
      return rows.map(normalizeTodo);
    },
    async findById(id) {
      await init();
      const { rows } = await pool.query('SELECT * FROM todos WHERE id = $1', [id]);
      return normalizeTodo(rows[0]);
    },
    async create(data) {
      await init();
      const { rows } = await pool.query(
        `INSERT INTO todos (title, description, priority, deadline, status)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [
          data.title,
          data.description,
          data.priority,
          data.deadline,
          data.status,
        ]
      );
      return normalizeTodo(rows[0]);
    },
    async update(id, data) {
      await init();
      const { rows } = await pool.query(
        `UPDATE todos
         SET title = $1, description = $2, priority = $3, deadline = $4, status = $5
         WHERE id = $6
         RETURNING *`,
        [
          data.title,
          data.description,
          data.priority,
          data.deadline,
          data.status,
          id,
        ]
      );
      return normalizeTodo(rows[0]);
    },
    async remove(id) {
      await init();
      const result = await pool.query('DELETE FROM todos WHERE id = $1', [id]);
      return result.rowCount > 0;
    },
    async close() {
      await pool.end();
    },
  };
}

const connectionString = (process.env.DATABASE_URL || '').trim();
const db = connectionString
  ? createPostgresAdapter(connectionString)
  : createSqliteAdapter();

module.exports = { db, SEED_TODOS };
