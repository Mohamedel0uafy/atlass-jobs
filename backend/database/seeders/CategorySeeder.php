<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Informatique',
                'slug' => 'informatique',
                'description' => 'Emplois dans le domaine de l\'informatique et des technologies'
            ],
            [
                'name' => 'Commerce',
                'slug' => 'commerce',
                'description' => 'Emplois dans le domaine du commerce et de la vente'
            ],
            [
                'name' => 'Ingénierie',
                'slug' => 'ingenierie',
                'description' => 'Emplois dans le domaine de l\'ingénierie'
            ],
            [
                'name' => 'Santé',
                'slug' => 'sante',
                'description' => 'Emplois dans le domaine de la santé'
            ],
            [
                'name' => 'Éducation',
                'slug' => 'education',
                'description' => 'Emplois dans le domaine de l\'éducation'
            ],
            [
                'name' => 'Finance',
                'slug' => 'finance',
                'description' => 'Emplois dans le domaine de la finance et de la comptabilité'
            ],
            [
                'name' => 'Marketing',
                'slug' => 'marketing',
                'description' => 'Emplois dans le domaine du marketing et de la communication'
            ],
            [
                'name' => 'Ressources Humaines',
                'slug' => 'rh',
                'description' => 'Emplois dans le domaine des ressources humaines'
            ],
            [
                'name' => 'Design',
                'slug' => 'design',
                'description' => 'Emplois dans le domaine du design et de la création'
            ],
            [
                'name' => 'Juridique',
                'slug' => 'juridique',
                'description' => 'Emplois dans le domaine juridique'
            ],
        ];

        foreach ($categories as $category) {
            Category::firstOrCreate(['slug' => $category['slug']], $category);
        }

        $this->command->info('Created ' . count($categories) . ' categories');
    }
}
