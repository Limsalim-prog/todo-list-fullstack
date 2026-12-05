-- Skema tabel todos untuk PostgreSQL / Supabase
-- Jalankan di Supabase SQL Editor jika ingin membuat tabel secara manual di dashboard Supabase.
-- (Jika backend dihubungkan via DATABASE_URL, tabel dan seed data juga dibuat otomatis saat startup.)

CREATE TABLE IF NOT EXISTS public.todos (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  priority VARCHAR(20) NOT NULL DEFAULT 'low' CHECK (priority IN ('low', 'medium', 'high')),
  deadline VARCHAR(20) NOT NULL DEFAULT '',
  status VARCHAR(20) NOT NULL DEFAULT 'to-do' CHECK (status IN ('to-do', 'in progress', 'done'))
);

-- Seed data awal (aman dijalankan saat tabel masih kosong)
INSERT INTO public.todos (title, description, priority, deadline, status)
SELECT * FROM (
  VALUES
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
    )
) AS seed(title, description, priority, deadline, status)
WHERE NOT EXISTS (SELECT 1 FROM public.todos);
