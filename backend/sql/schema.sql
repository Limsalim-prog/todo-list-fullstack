-- Skema tabel todos (SQLite)
-- Tabel ini dibuat otomatis saat backend dijalankan pertama kali.

CREATE TABLE IF NOT EXISTS todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  priority TEXT NOT NULL DEFAULT 'low' CHECK (priority IN ('low', 'medium', 'high')),
  deadline TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'to-do' CHECK (status IN ('to-do', 'in progress', 'done'))
);

-- Seed data awal (dijalankan otomatis jika tabel masih kosong)
INSERT INTO todos (title, description, priority, deadline, status) VALUES
  (
    'Mengerjakan Proyek Computer Vision',
    'Menyelesaikan proyek akhir computer vision tentang deteksi penggunaan helm',
    'high',
    '2026-10-11',
    'in progress'
  ),
  (
    'Mempelajari Dasar Zustand',
    'Memahami konsep state management ringan menggunakan Zustand pada aplikasi React',
    'low',
    '2026-11-25',
    'in progress'
  ),
  (
    'Membuat Website Portfolio',
    'Merancang dan membangun website portfolio pribadi dengan tampilan responsif',
    'low',
    '2026-10-20',
    'in progress'
  ),
  (
    'Mempelajari React Hooks',
    'Mendalami penggunaan useState, useEffect, useContext, dan custom hooks di React',
    'low',
    '2026-10-11',
    'to-do'
  );
