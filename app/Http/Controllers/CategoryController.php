<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Category;

class CategoryController extends Controller
{
    public function index()
    {
        // Ambil kategori global (user_id = null) DAN kategori milik user ini
        $categories = Category::whereNull('user_id')
            ->orWhere('user_id', auth()->id())
            ->orderBy('type')
            ->orderBy('name')
            ->get();

        return Inertia::render('Category', [
            'categories' => $categories, // Ini dipakai untuk list halaman DAN modal input bawah
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:50',
            'icon' => 'required|string|max:10', // Cukup untuk emoji
            'type' => 'required|in:income,expense',
        ]);

        // Tandai bahwa kategori ini milik user yang sedang login
        $validated['user_id'] = auth()->id();

        Category::create($validated);

        return back()->with('success', 'Kategori baru berhasil ditambahkan!');
    }

    public function destroy(Category $category)
    {
        // Pastikan user hanya bisa menghapus kategori buatannya sendiri
        if ($category->user_id === auth()->id()) {
            $category->delete();
            return back()->with('success', 'Kategori berhasil dihapus!');
        }

        return back()->with('error', 'Kategori bawaan sistem tidak bisa dihapus.');
    }
}
