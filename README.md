# Todo List Full-Stack

Aplikasi **To-Do List** full-stack yang terdiri dari frontend **React + Vite** dan backend **REST API Express** yang terhubung ke database online

## Struktur Folder

```text
todo-list-fullstack/
├── backend/
│   ├── config/
│   │   └── db.js               
│   ├── controllers/
│   │   └── todoController.js   
│   ├── database/               
│   ├── routes/
│   │   └── todoRoutes.js       
│   ├── scripts/
│   │   ├── initDb.js           
│   │   └── inspectDb.js        
│   ├── sql/
│   │   ├── schema.sql          
│   │   └── schema.supabase.sql 
│   ├── .env.example
│   ├── app.js
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/         
│   │   ├── pages/              
│   │   ├── services/           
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

- **Node.js v22.5+ / v24+** 
menggunakan `node:sqlite` bawaan untuk mode SQLite lokal, atau `pg` jika terhubung ke Supabase/PostgreSQL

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
   - Untuk melihat isi tabel `todos` langsung dari terminal:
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

### 5. Konfirmasi Hapus
![Konfirmasi Hapus](./screenshots/konfirmasi-hapus.png)
### 6. Bukti Database Local menggunakan postman
![Database Todos Offline](./screenshots/database-todos-local.png)
### 7. Bukti Database Online menggunakan supabase
![Database Todos Online ](./screenshots/database-todos-international.png)

 ## link video
 <a href="https://drive.google.com/file/d/1oMEBALiXImOeJwqkHZxZKttE0L-pztqE/view?usp=sharing"> Tampilkan Dosa </a>
