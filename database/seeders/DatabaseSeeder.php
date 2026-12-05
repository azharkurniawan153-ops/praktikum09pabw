<?php

namespace Database\Seeders;

use App\Models\Book;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::updateOrCreate(
            ['email' => 'admin@sipustaka.test'],
            [
                'name' => 'Petugas Admin',
                'password' => 'password',
                'role' => 'admin',
                'email_verified_at' => now(),
            ]
        );

        $member = User::updateOrCreate(
            ['email' => 'user@sipustaka.test'],
            [
                'name' => 'Anggota User',
                'password' => 'password',
                'role' => 'user',
                'email_verified_at' => now(),
            ]
        );

        $books = [
            ['Pemrograman Web dengan Laravel', 'Budi Santoso', 'Informatika', 2022, 8],
            ['Dasar-Dasar React', 'Siti Rahma', 'Andi Offset', 2023, 5],
            ['Basis Data Relasional', 'Agus Wijaya', 'Erlangga', 2020, 6],
            ['Algoritma dan Struktur Data', 'Dewi Lestari', 'Informatika', 2019, 4],
            ['Jaringan Komputer', 'Rudi Hartono', 'Graha Ilmu', 2021, 7],
            ['Rekayasa Perangkat Lunak', 'Nina Kartika', 'Andi Offset', 2018, 3],
        ];

        foreach ($books as [$judul, $penulis, $penerbit, $tahun, $stok]) {
            Book::updateOrCreate(
                ['judul' => $judul],
                [
                    'penulis' => $penulis,
                    'penerbit' => $penerbit,
                    'tahun_terbit' => $tahun,
                    'stok' => $stok,
                ]
            );
        }
    }
}
