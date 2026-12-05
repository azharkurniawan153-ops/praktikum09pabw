<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Modules\Buku\Models\Buku;
use Modules\Peminjaman\Models\Peminjaman;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Akun admin (petugas)
        User::updateOrCreate(
            ['email' => 'admin@sipustaka.test'],
            [
                'name' => 'Petugas Admin',
                'password' => 'password',
                'role' => 'admin',
                'email_verified_at' => now(),
            ]
        );

        // Akun user (anggota)
        User::updateOrCreate(
            ['email' => 'user@sipustaka.test'],
            [
                'name' => 'Anggota User',
                'password' => 'password',
                'role' => 'user',
                'email_verified_at' => now(),
            ]
        );

        // Data contoh buku
        $buku = [
            ['Pemrograman Web dengan Laravel', 'Budi Santoso', 'Informatika', 2022, 8],
            ['Dasar-Dasar React', 'Siti Rahma', 'Andi Offset', 2023, 5],
            ['Basis Data Relasional', 'Agus Wijaya', 'Erlangga', 2020, 6],
            ['Algoritma dan Struktur Data', 'Dewi Lestari', 'Informatika', 2019, 4],
            ['Jaringan Komputer', 'Rudi Hartono', 'Graha Ilmu', 2021, 7],
            ['Rekayasa Perangkat Lunak', 'Nina Kartika', 'Andi Offset', 2018, 3],
        ];

        foreach ($buku as [$judul, $penulis, $penerbit, $tahun, $stok]) {
            Buku::updateOrCreate(
                ['judul' => $judul],
                ['penulis' => $penulis, 'penerbit' => $penerbit, 'tahun_terbit' => $tahun, 'stok' => $stok]
            );
        }

        // Data contoh peminjaman (tanpa berkas bukti)
        if (Peminjaman::count() === 0) {
            Peminjaman::create([
                'nama_peminjam' => 'Anggota User',
                'judul_buku' => 'Dasar-Dasar React',
                'tanggal_pinjam' => now()->subDays(5)->toDateString(),
                'tanggal_kembali' => now()->addDays(2)->toDateString(),
                'status' => 'Dipinjam',
            ]);
            Peminjaman::create([
                'nama_peminjam' => 'Rina Maharani',
                'judul_buku' => 'Basis Data Relasional',
                'tanggal_pinjam' => now()->subDays(14)->toDateString(),
                'tanggal_kembali' => now()->subDays(7)->toDateString(),
                'status' => 'Dikembalikan',
            ]);
        }
    }
}
