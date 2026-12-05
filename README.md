# Todo List Full-Stack (React + Express + SQLite / Supabase)

Aplikasi **To-Do List** full-stack yang terdiri dari frontend **React + Vite** dan backend **REST API Express** yang terhubung ke database sungguhan (**SQLite** secara default, atau **Supabase / PostgreSQL** jika `DATABASE_URL` diisi di `.env`).

## Struktur Folder

```text
todo-list-fullstack/
├── backend/
│   ├── config/
│   │   └── db.js               # Adapter database (SQLite default + PostgreSQL/Supabase)
│   ├── controllers/
│   │   └── todoController.js   # Logika CRUD + validasi request
│   ├── database/               # Folder tempat file todos.db dibuat otomatis (mode SQLite)
│   ├── routes/
│   │   └── todoRoutes.js       # Routing endpoint /api/todos
│   ├── scripts/
│   │   ├── initDb.js           # Skrip inisialisasi tabel & seed data (npm run db:init)
│   │   └── inspectDb.js        # Skrip CLI untuk melihat isi tabel todos (npm run db:show)
│   ├── sql/
│   │   ├── schema.sql          # Skema SQL & seed data untuk SQLite
│   │   └── schema.supabase.sql # Skema SQL & seed data untuk PostgreSQL / Supabase
│   ├── .env.example
│   ├── app.js
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/         # Modal tambah/edit, modal konfirmasi hapus, toast
│   │   ├── pages/              # Halaman utama (/) & detail (/todo/:id)
│   │   ├── services/           # Klien REST API (fetch)
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Prasyarat

- **Node.js v22.5+ / v24+** (menggunakan `node:sqlite` bawaan untuk mode SQLite lokal, atau `pg` jika terhubung ke Supabase/PostgreSQL).

## Setup Database & Menjalankan Backend

1. Masuk ke folder `backend`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Salin `.env.example` menjadi `.env` (jika belum ada):
   ```bash
   copy .env.example .env
   ```
4. Pilih mode database di `backend/.env`:
   - **Mode SQLite Lokal (Default)**: Biarkan `DATABASE_URL` kosong/dikomentari. File database otomatis dibuat di `backend/database/todos.db` lengkap dengan 4 data seed awal.
   - **Mode Supabase / PostgreSQL (Opsional)**:
     1. Buka **Supabase Dashboard → SQL Editor** lalu jalankan isi file [schema.supabase.sql](./backend/sql/schema.supabase.sql) (atau biarkan backend membuat tabel otomatis).
     2. Isi `DATABASE_URL` di `backend/.env` dengan connection string PostgreSQL dari Supabase (`Project Settings → Database → Connection string`).
     3. Jalankan inisialisasi jika perlu:
        ```bash
        npm run db:init
        ```
5. Jalankan server backend:
   ```bash
   npm run dev
   ```
   Atau mode normal:
   ```bash
   npm start
   ```
   - Server berjalan di `http://localhost:5000`.
   - Untuk melihat isi tabel `todos` langsung dari terminal (berguna saat demo video):
     ```bash
     npm run db:show
     ```

## Menjalankan Frontend

Buka terminal baru, lalu:

1. Masuk ke folder `frontend`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Salin `.env.example` menjadi `.env` (jika belum ada):
   ```bash
   copy .env.example .env
   ```
4. Jalankan aplikasi React + Vite:
   ```bash
   npm run dev
   ```
   - Aplikasi dapat diakses di `http://localhost:5173`.

## Endpoint REST API

| Method | Endpoint | Keterangan |
| :--- | :--- | :--- |
| `GET` | `/api/todos` | Mengambil semua data todo |
| `GET` | `/api/todos/:id` | Mengambil 1 data todo berdasarkan ID |
| `POST` | `/api/todos` | Menambahkan todo baru ke database |
| `PUT` | `/api/todos/:id` | Memperbarui data todo berdasarkan ID |
| `DELETE` | `/api/todos/:id` | Menghapus todo berdasarkan ID dari database |

### Skema Tabel `todos`

| Kolom | Tipe | Keterangan |
| :--- | :--- | :--- |
| `id` | `INTEGER PRIMARY KEY AUTOINCREMENT` / `SERIAL PRIMARY KEY` | ID unik todo |
| `title` | `TEXT NOT NULL` | Judul tugas (wajib diisi) |
| `description` | `TEXT NOT NULL` | Deskripsi tugas |
| `priority` | `TEXT / VARCHAR(20)` | Prioritas (`low`, `medium`, `high`) |
| `deadline` | `TEXT / VARCHAR(20)` | Batas waktu (`YYYY-MM-DD`) |
| `status` | `TEXT / VARCHAR(20)` | Status (`to-do`, `in progress`, `done`) |

## Screenshot Hasil Implementasi

> Tambahkan screenshot aplikasi yang sudah berjalan pada bagian di bawah ini sebelum dikumpulkan.

### 1. Halaman Utama (`/` - Daftar Todo)
![Halaman Utama Todo List](./screenshots/home-todo-list.png)

### 2. Modal Tambah Todo
![Modal Tambah Todo](./screenshots/modal-tambah-todo.png)

### 3. Halaman Detail Todo (`/todo/:id`)
![Halaman Detail Todo](./screenshots/detail-todo.png)

### 4. Modal Update Todo
![Modal Update Todo](./screenshots/modal-update-todo.png)

### 5. Konfirmasi Hapus & Bukti Database
![Konfirmasi Hapus](./screenshots/konfirmasi-hapus.png)
![Database Todos](./screenshots/database-todos.png)
