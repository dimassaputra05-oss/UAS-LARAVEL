<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index(Request $request)
{
    
    $search = $request->search;

    $users = User::query()
        ->when($search, function ($query) use ($search) {
            $query->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
        })
        ->latest()
        ->paginate(10)
        ->withQueryString();

    return Inertia::render('Users/Index', [
    'users' => $users,

    'totalUsers' => User::count(),

    'filters' => [
        'search' => $search,
    ],
]);
}
    public function create()
{
        return Inertia::render('Users/Create');
    }

    public function edit(User $user)
{
    return Inertia::render('Users/Edit', [
        'user' => $user,
    ]);
}

    public function store(Request $request)
{
    $validated = $request->validate([
        'name' => [
            'required',
            'max:255',
        ],

        'email' => [
            'required',
            'email',
            'unique:users,email',
        ],

        'password' => [
            'required',
            'min:8',
        ],

        'role' => [
            'required',
            'in:admin,manager,user',
        ],
    ]);

    User::create($validated);   

    return redirect()
        ->route('users.index')
        ->with(
            'success',
            'User berhasil ditambahkan.'
        );
}

public function update(Request $request, User $user)
{
    $validated = $request->validate([
        'name' => [
            'required',
            'max:255',
        ],

        'email' => [
            'required',
            'email',
            Rule::unique('users')->ignore($user->id),
        ],

        'role' => [
            'required',
            'in:admin,manager,user',
        ],
    ]);

    $user->update($validated);

    return redirect()
        ->route('users.index')
        ->with(
            'success',
            'User berhasil diperbarui.'
        );
}

public function destroy(User $user)
{
    $user->delete();

    return redirect()
        ->route('users.index')
        ->with(
            'success',
            'User berhasil dihapus.'
        );
}
}
