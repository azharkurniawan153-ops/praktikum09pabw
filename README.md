# SiPustaka HMVC React (Tugas Praktikum Modul 9)

Isi zip ini adalah **file kode yang ditimpa/ditambahkan ke project Laravel React Starter Kit yang baru** (bukan seluruh project, karena folder `vendor`, `node_modules`, dan file bawaan starter kit dibuat oleh Composer/npm di komputer Anda). Strukturnya mengikuti folder project, jadi tinggal *copy - paste - Replace*.

```
app/Actions/Fortify/CreateNewUser.php     register selalu role "user"
app/Http/Middleware/RoleMiddleware.php    middleware role (alias "role")
app/Http/Middleware/HandleInertiaRequests.php   shared props: auth.role + flash
app/Models/User.php                       + kolom role
bootstrap/app.php                         alias middleware + halaman error 403
database/migrations/..._add_role_to_users_table.php
database/seeders/DatabaseSeeder.php       admin + user + contoh data
modules_statuses.json                     status modul nwidart
Modules/Buku/             CRUD Inertia + useForm()  (admin CRUD, user lihat)
Modules/Peminjaman/       CRUD AJAX fetch() + upload bukti
Modules/UserManagement/   CRUD user (khusus admin)
resources/js/components/  app-sidebar (menu per role), flash-message, field-error, app-pagination
resources/js/lib/ajax.ts  helper fetch() + CSRF
resources/js/pages/error.tsx   halaman error 403
```

Akun hasil seeder (password semuanya `password`):

| Role  | Email                 |
|-------|-----------------------|
| admin | admin@sipustaka.test  |
| user  | user@sipustaka.test   |

---

## Langkah menerapkan

### Langkah 1 - Buat project Laravel React Starter Kit
```
laravel new sipustaka_hmvc_react
```
Pilih **React** sebagai starter kit dan **Laravel's built-in authentication** (Fortify), bukan WorkOS. Jika perintah `laravel` belum ada:
```
composer create-project laravel/react-starter-kit sipustaka_hmvc_react
```
Lalu:
```
cd sipustaka_hmvc_react
code .
```

### Langkah 2 - Database
1. Nyalakan Apache dan MySQL di XAMPP.
2. phpMyAdmin (http://localhost/phpmyadmin) > Databases > nama `db_sipustaka`, collation `utf8mb4_unicode_ci` > Create.
3. Edit `.env`:
```
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=db_sipustaka
DB_USERNAME=root
DB_PASSWORD=
```
(Jika `.env` masih berisi `DB_CONNECTION=sqlite`, ganti seperti di atas.)

### Langkah 3 - Pasang nwidart/laravel-modules + merge-plugin
```
composer require nwidart/laravel-modules wikimedia/composer-merge-plugin
php artisan vendor:publish --provider="Nwidart\Modules\LaravelModulesServiceProvider"
```
Jika Composer menanyakan izin plugin, jawab `y`. Lalu buka `composer.json` dan **tambahkan** `merge-plugin` di bagian `extra` serta izin plugin di bagian `config`:
```json
"extra": {
    "laravel": {
        "dont-discover": []
    },
    "merge-plugin": {
        "include": [
            "Modules/*/composer.json"
        ]
    }
},
"config": {
    "allow-plugins": {
        "wikimedia/composer-merge-plugin": true
    }
}
```
(Bagian `extra` dan `config` sudah ada di file; cukup tambahkan blok `merge-plugin` dan baris `wikimedia/composer-merge-plugin` ke dalamnya, jangan menghapus isi yang lain.)

### Langkah 4 - Salin file dari zip ini
Ekstrak zip ini, lalu **copy semua isinya ke folder project** `sipustaka_hmvc_react` dan pilih **Replace** jika ditanya. File yang tertimpa: `CreateNewUser.php`, `User.php`, `HandleInertiaRequests.php`, `bootstrap/app.php`, `DatabaseSeeder.php`, `app-sidebar.tsx`.

> Jika `bootstrap/app.php` atau `app-sidebar.tsx` di starter kit Anda berbeda isinya sehingga error, jangan ditimpa penuh; cukup tambahkan bagian yang relevan: (a) `$middleware->alias(['role' => RoleMiddleware::class]);` dan blok `$exceptions->respond(...)` untuk 403, (b) di sidebar, filter menu berdasarkan `auth.role`.

Kemudian daftarkan autoload modul:
```
composer dump-autoload
php artisan module:list
```
Harus tampil 3 modul (Buku, Peminjaman, UserManagement) berstatus Enabled.

### Langkah 5 - Atur resolve halaman modul di `resources/js/app.tsx`
Cari baris `resolve:` lalu ganti dengan:
```tsx
resolve: (name) => {
    const pages = import.meta.glob([
        './pages/**/*.tsx',
        '../../Modules/*/resources/js/pages/**/*.tsx',
    ]);

    // Halaman modul memakai format NamaModul::nama-halaman, mis. "Buku::index"
    if (name.includes('::')) {
        const [module, page] = name.split('::');

        return resolvePageComponent(`../../Modules/${module}/resources/js/pages/${page}.tsx`, pages);
    }

    return resolvePageComponent(`./pages/${name}.tsx`, pages);
},
```

### Langkah 6 - Tambahkan `@source` di `resources/css/app.css`
Letakkan di bawah baris `@source` yang sudah ada, agar Tailwind memindai class di folder Modules:
```css
@source '../../Modules/*/resources/js/**/*.{ts,tsx}';
```
(Opsional agar `npm run types` tidak error) di `tsconfig.json`, tambahkan `"Modules/**/*.tsx"` ke dalam array `include`.

### Langkah 7 - Migrasi, seeder, storage link
```
php artisan migrate:fresh --seed
php artisan storage:link
```
Tabel yang terbentuk: `users` (ada kolom `role`), `buku`, `peminjaman`, dan tabel bawaan lainnya.

### Langkah 8 - Jalankan
Terminal 1: `php artisan serve`  
Terminal 2: `npm install` (sekali saja) lalu `npm run dev`  
Buka http://localhost:8000 lalu login.

---

## Cara menguji sesuai ketentuan

| Ketentuan | Cara uji |
|---|---|
| Register wajib role user | Register akun baru > cek phpMyAdmin tabel `users` kolom `role` = `user` |
| Menu sidebar per role | Login admin: ada Dashboard, Buku, Peminjaman, Manajemen User. Login user: tanpa Manajemen User |
| Modul Buku | Admin: tambah/ubah/hapus (error validasi tampil di bawah input, pesan sukses muncul). User: hanya lihat. Coba pencarian dan pagination (5 data per halaman) |
| Modul Peminjaman (AJAX) | Menu Peminjaman: tambah/ubah/hapus tanpa pindah halaman. Kirim form kosong atau berkas > 2 MB / format salah untuk melihat error **422** di bawah input |
| Upload berkas | Unggah jpg/png/pdf, klik "Lihat" untuk membukanya, edit dengan berkas baru (berkas lama terhapus), hapus data (berkas ikut terhapus) |
| UserManagement | Admin tambah/ubah (termasuk role)/hapus user. Coba hapus atau turunkan role akun sendiri: ditolak |
| **Bukti 403** | Login sebagai `user@sipustaka.test`, buka http://localhost:8000/users > tampil halaman 403. Screenshot |
| **Bukti AJAX** | Buka DevTools (F12) > tab **Network** > filter **Fetch/XHR**, lalu tambah/ubah/hapus peminjaman. Tampak request `data` (GET/POST/DELETE). Screenshot |
| **Bukti storage** | Buka folder `storage/app/public/bukti-peminjaman` (screenshot isi folder) |
| **Bukti database** | phpMyAdmin > `db_sipustaka` > tabel `peminjaman` > kolom `bukti_path` (screenshot) |

## Ringkasan route
| URL | Akses |
|---|---|
| `/buku` | admin & user (lihat) |
| `/buku/create`, `/buku/{id}/edit` | admin |
| `/peminjaman` + `/peminjaman/data` (AJAX) | admin & user |
| `/users`, `/users/create`, `/users/{id}/edit` | admin (user biasa dapat 403) |

## Jika ada masalah
- **Halaman modul tidak ketemu / "Page not found"**: cek Langkah 5 (resolve) dan pastikan `npm run dev` berjalan.
- **Tampilan modul tidak ber-style**: cek Langkah 6 (`@source`), lalu restart `npm run dev`.
- **Class `Modules\...` not found**: jalankan `composer dump-autoload` (cek merge-plugin di Langkah 3).
- **Tautan bukti 404**: jalankan `php artisan storage:link`.
- **419 (CSRF) saat AJAX**: pastikan membuka lewat URL yang sama dengan `APP_URL` (localhost atau 127.0.0.1) lalu login ulang.
