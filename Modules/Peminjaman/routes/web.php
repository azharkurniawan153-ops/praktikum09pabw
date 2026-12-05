<?php

use Illuminate\Support\Facades\Route;
use Modules\Peminjaman\Http\Controllers\PeminjamanController;

// Dapat diakses admin maupun user (cukup login)
Route::middleware(['auth'])->prefix('peminjaman')->name('peminjaman.')->group(function () {
    Route::get('/', [PeminjamanController::class, 'page'])->name('page');

    // Endpoint AJAX (JSON) - dipanggil dengan fetch()
    Route::get('/data', [PeminjamanController::class, 'index'])->name('index');
    Route::post('/data', [PeminjamanController::class, 'store'])->name('store');
    Route::put('/data/{peminjaman}', [PeminjamanController::class, 'update'])->name('update');
    Route::delete('/data/{peminjaman}', [PeminjamanController::class, 'destroy'])->name('destroy');
});
