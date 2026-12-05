<?php

namespace Modules\Buku\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Modules\Buku\Http\Requests\BukuRequest;
use Modules\Buku\Models\Buku;

class BukuController extends Controller
{
    /** Daftar buku (admin & user) + pencarian + pagination. */
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));

        $buku = Buku::query()
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('judul', 'like', "%{$search}%")
                        ->orWhere('penulis', 'like', "%{$search}%")
                        ->orWhere('penerbit', 'like', "%{$search}%");
                });
            })
            ->orderBy('judul')
            ->paginate(5)
            ->withQueryString();

        return Inertia::render('Buku::index', [
            'buku' => $buku,
            'filters' => ['search' => $search],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Buku::create');
    }

    public function store(BukuRequest $request): RedirectResponse
    {
        Buku::create($request->validated());

        return to_route('buku.index')->with('success', 'Buku berhasil ditambahkan.');
    }

    public function edit(Buku $buku): Response
    {
        return Inertia::render('Buku::edit', ['buku' => $buku]);
    }

    public function update(BukuRequest $request, Buku $buku): RedirectResponse
    {
        $buku->update($request->validated());

        return to_route('buku.index')->with('success', 'Buku berhasil diubah.');
    }

    public function destroy(Buku $buku): RedirectResponse
    {
        $buku->delete();

        return to_route('buku.index')->with('success', 'Buku berhasil dihapus.');
    }
}
