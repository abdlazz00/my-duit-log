<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Makan', 'icon' => '🍔', 'type' => 'expense'],
            ['name' => 'Transportasi', 'icon' => '🚌', 'type' => 'expense'],
            ['name' => 'Belanja', 'icon' => '🛒', 'type' => 'expense'],
            ['name' => 'Tagihan', 'icon' => '💡', 'type' => 'expense'],

            ['name' => 'Gaji', 'icon' => '💰', 'type' => 'income'],
            ['name' => 'Bisnis', 'icon' => '💼', 'type' => 'income'],
            ['name' => 'Bonus', 'icon' => '🎁', 'type' => 'income'],
            ['name' => 'Lainnya', 'icon' => '➕', 'type' => 'income'],
        ];

        foreach ($categories as $category) {
            Category::create([
                'user_id' => null,
                'name' => $category['name'],
                'icon' => $category['icon'],
                'type' => $category['type'],
            ]);
        }
    }
}
