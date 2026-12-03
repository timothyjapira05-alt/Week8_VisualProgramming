# API Akademik (Express + TypeScript + Prisma + PostgreSQL)

## Menjalankan
1. Buat database kosong bernama `akademik` di PostgreSQL.
2. `cp .env.example .env` lalu isi password PostgreSQL di `DATABASE_URL`.
3. `npm install`
4. `npx prisma migrate dev --name init`   (membuat 3 tabel)
5. `npm run seed`                         (dummy data)
6. `npm run dev`                          (http://localhost:3000)

## Endpoint (Postman, Body -> raw -> JSON)
| Method | URL | Body |
|---|---|---|
| POST | /mahasiswa | `{"nama":"Fani","nim":"2023006"}` |
| GET | /mahasiswa | |
| PUT | /mahasiswa/:id | `{"nama":"Fani Baru"}` (field boleh sebagian) |
| DELETE | /mahasiswa/:id | |
| POST | /mahasiswa/:id/kelas | `{"matakuliahId":1,"tanggalKelas":"2026-12-10","jamKelas":"13:00"}` |
| POST | /matakuliah | `{"nama":"Jaringan","kode":"IF103","namaDosen":"Dr. Rina","imageUrl":"https://example.com/net.jpg"}` |
| GET | /matakuliah | |
| GET | /matakuliah/:id/jadwal | |
| PUT | /matakuliah/:id | `{"namaDosen":"Dr. Baru"}` |
| DELETE | /matakuliah/:id | |

## Struktur
- `routes/` -> daftar URL
- `controllers/` -> baca request, validasi, kirim response
- `services/` -> logika bisnis + query Prisma
- `validations/` -> skema Zod
- `middleware/` -> penanganan error terpusat
