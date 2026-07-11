<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Models\User;
use App\Http\Controllers\UserController;
use App\Http\Controllers\MahasiswaController;

Route::get('/testing-user', function () {
    return User::all();
});

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {

    Route::resource('users', UserController::class);

    Route::get('/dashboard', function () {
    return redirect()->route('dashboard.mahasiswa');
})->name('dashboard');

    Route::get(
    '/dashboard-mahasiswa',
    [MahasiswaController::class, 'dashboard']
)->name('dashboard.mahasiswa');

    Route::resource('mahasiswa', MahasiswaController::class);

});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
