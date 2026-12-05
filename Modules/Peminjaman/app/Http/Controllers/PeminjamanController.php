<?php

namespace Modules\Peminjaman\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Peminjaman\Http\Requests\PeminjamanRequest;
use Modules\Peminjaman\Models\Peminjaman;

class PeminjamanController extends Controller
{
    /** Halaman React (kerangka saja). Datanya diambil lewat fetch() ke endpoint JSON. */
    public function page(): Response
    {
        return Inertia::render('Peminjaman::index');
    }

    /** AJAX: tampil data. */
    public function index(Request $request): JsonResponse
    {
        $search = trim((string) $request->query('search', ''));

        $data = Peminjaman::query()
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('nama_peminjam', 'like', "%{$search}%")
                        ->orWhere('judul_buku', 'like', "%{$search}%");
                });
            })
            ->latest('id')
            ->get();

        return response()->json(['data' => $data]);
    }

    /** AJAX: tambah data (multipart/form-data). */
    public function store(PeminjamanRequest $request): JsonResponse
    {
        $data = $request->safe()->except('bukti');

        if ($request->hasFile('bukti')) {
            $data['bukti_path'] = $request->file('bukti')->store('bukti-peminjaman', 'public');
        }

        $peminjaman = Peminjaman::create($data);

        return response()->json([
            'message' => 'Data peminjaman berhasil ditambahkan.',
            'data' => $peminjaman,
        ], 201);
    }

    /** AJAX: ubah data. Berkas lama diganti jika ada berkas baru. */
    public function update(PeminjamanRequest $request, Peminjaman $peminjaman): JsonResponse
    {
        $data = $request->safe()->except('bukti');

        if ($request->hasFile('bukti')) {
            if ($peminjaman->bukti_path) {
                Storage::disk('public')->delete($peminjaman->bukti_path);
            }
            $data['bukti_path'] = $request->file('bukti')->store('bukti-peminjaman', 'public');
        }

        $peminjaman->update($data);

        return response()->json([
            'message' => 'Data peminjaman berhasil diubah.',
            'data' => $peminjaman->fresh(),
        ]);
    }

    /** AJAX: hapus data beserta berkas di storage. */
    public function destroy(Peminjaman $peminjaman): JsonResponse
    {
        if ($peminjaman->bukti_path) {
            Storage::disk('public')->delete($peminjaman->bukti_path);
        }

        $peminjaman->delete();

        return response()->json(['message' => 'Data peminjaman berhasil dihapus.']);
    }
}
