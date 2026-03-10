<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TransactionController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

//Route::get('/dashboard', function () {
//    return Inertia::render('Dashboard');
//})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    // --- 1. Rute Halaman Profil Baru ---
    Route::get('/profile', [ProfileController::class, 'index'])->name('profile.index'); // Halaman Utama Profil
    Route::get('/profile/edit', [ProfileController::class, 'edit'])->name('profile.edit'); // Halaman Form Edit
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // --- 2. Rute Transaksi & Dashboard ---
    Route::get('/dashboard', [TransactionController::class, 'index'])->name('dashboard');
    Route::get('/history', [TransactionController::class, 'history'])->name('history');
    Route::get('/statistics', [TransactionController::class, 'statistics'])->name('statistics');
    Route::post('/transactions', [TransactionController::class, 'store'])->name('transactions.store');
    Route::delete('/transactions/{transaction}', [TransactionController::class, 'destroy'])->name('transactions.destroy');
    Route::post('/transactions/sync', [TransactionController::class, 'sync'])->name('transactions.sync');
    Route::post('/transactions/scan', [TransactionController::class, 'scanReceipt'])->name('transactions.scan');


    // --- 3. Rute Kategori ---
    Route::get('/categories', [CategoryController::class, 'index'])->name('categories.index');
    Route::post('/categories', [CategoryController::class, 'store'])->name('categories.store');
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])->name('categories.destroy');
});

require __DIR__.'/auth.php';
