<?php

namespace App\Http\Controllers;

use App\Models\Mahasiswa;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MahasiswaController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->search;

        $mahasiswas = Mahasiswa::query()
            ->when($search, function ($query) use ($search) {
                $query->where('nim', 'like', "%{$search}%")
                      ->orWhere('nama', 'like', "%{$search}%")
                      ->orWhere('jurusan', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Mahasiswa/Index', [
            'mahasiswas' => $mahasiswas,
            'totalMahasiswa' => Mahasiswa::count(),
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    public function dashboard()
{
    return Inertia::render('Mahasiswa/Dashboard', [

        'totalMahasiswa' => Mahasiswa::count(),

        'totalJurusan' => Mahasiswa::distinct('jurusan')
                                  ->count('jurusan'),

        'angkatanTertua' => Mahasiswa::min('angkatan'),

        'angkatanTerbaru' => Mahasiswa::max('angkatan'),

    ]);
}

    public function create()
    {
        return Inertia::render('Mahasiswa/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nim' => [
                'required',
                'unique:mahasiswas,nim',
            ],

            'nama' => [
                'required',
                'max:255',
            ],

            'jurusan' => [
                'required',
            ],

            'angkatan' => [
                'required',
                'digits:4',
            ],
        ]);

        Mahasiswa::create($validated);

        return redirect()
            ->route('mahasiswa.index')
            ->with(
                'success',
                'Data mahasiswa berhasil ditambahkan.'
            );
    }

    public function edit(Mahasiswa $mahasiswa)
    {
        return Inertia::render('Mahasiswa/Edit', [
            'mahasiswa' => $mahasiswa,
        ]);
    }

    public function update(Request $request, Mahasiswa $mahasiswa)
    {
        $validated = $request->validate([
            'nim' => [
                'required',
                'unique:mahasiswas,nim,' . $mahasiswa->id,
            ],

            'nama' => [
                'required',
                'max:255',
            ],

            'jurusan' => [
                'required',
                'max:255',
            ],

            'angkatan' => [
                'required',
                'digits:4',
            ],
        ]);

        $mahasiswa->update($validated);

        return redirect()
            ->route('mahasiswa.index')
            ->with(
                'success',
                'Data mahasiswa berhasil diperbarui.'
            );
    }

    public function destroy(Mahasiswa $mahasiswa)
    {
        $mahasiswa->delete();

        return redirect()
            ->route('mahasiswa.index')
            ->with(
                'success',
                'Mahasiswa berhasil dihapus.'
            );
    }
}