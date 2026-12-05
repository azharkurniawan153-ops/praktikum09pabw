# SiPustaka

SiPustaka adalah aplikasi perpustakaan berbasis Laravel REST API dan frontend React. Backend menyediakan autentikasi token (Laravel Sanctum), pengelolaan buku, dan peminjaman.

## Teknologi

- Laravel 13 dan PHP 8.3+
- Laravel Sanctum untuk autentikasi Bearer Token
- React, React Router, dan Tailwind CSS untuk frontend
- MySQL/MariaDB sebagai basis data

## Persiapan

Pastikan PHP, Composer, Node.js/npm, dan MySQL/MariaDB sudah terpasang.

1. Salin `.env.example` menjadi `.env`:

   ```powershell
   Copy-Item .env.example .env
   ```

2. Atur koneksi database pada `.env`:

   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=db_sipustaka
   DB_USERNAME=root
   DB_PASSWORD=
   ```

   Buat database `db_sipustaka` terlebih dahulu melalui phpMyAdmin atau MySQL.

3. Pastikan alamat API frontend pada `.env`:

   ```env
   VITE_API_URL=http://localhost:8000/api
   ```

## Menjalankan backend Laravel

```bash
composer install
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

Backend berjalan pada `http://localhost:8000`.

Seeder menyediakan akun contoh:

| Role | Email | Password |
|---|---|---|
| Admin | admin@sipustaka.test | password |
| Anggota | user@sipustaka.test | password |

## Menjalankan frontend React

Buka terminal baru pada folder project:

```bash
npm install react react-dom react-router-dom
npm run dev
```

Perintah tersebut memasang dependensi React yang digunakan oleh frontend sekaligus menyelaraskan `package-lock.json`. Buka alamat Vite yang ditampilkan pada terminal (umumnya `http://localhost:5173`).

## Endpoint REST API

Endpoint utama tersedia pada prefix `/api`:

| Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/api/auth/register` | Registrasi |
| POST | `/api/auth/login` | Login dan memperoleh token |
| GET | `/api/auth/me` | Informasi akun aktif (token) |
| POST | `/api/auth/logout` | Logout (token) |
| GET | `/api/books` | Daftar buku |
| GET | `/api/books/{id}` | Detail buku |
| POST | `/api/books` | Tambah buku (token) |
| PATCH | `/api/books/{id}` | Ubah buku (token) |
| DELETE | `/api/books/{id}` | Hapus buku (token) |
| GET | `/api/loans` | Daftar peminjaman akun aktif (token) |
| POST | `/api/loans` | Buat peminjaman (token) |
| GET | `/api/loans/{id}` | Detail peminjaman (token) |
| PATCH | `/api/loans/{id}` | Ubah peminjaman (token) |
| DELETE | `/api/loans/{id}` | Hapus peminjaman (token) |

Untuk endpoint yang memerlukan autentikasi, kirim header `Accept: application/json` dan `Authorization: Bearer <token>`.

## Catatan repository

- Jangan mengunggah file `.env` karena berisi konfigurasi lokal dan rahasia aplikasi.
- Folder `vendor` dan `node_modules` dibuat ulang melalui Composer dan npm, sehingga tidak perlu disimpan di Git.
- `.env.example` merupakan template konfigurasi yang aman untuk dibagikan.
