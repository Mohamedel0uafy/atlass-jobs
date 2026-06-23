<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'name' => 'Candidate 1',
                'email' => 'candidate1@example.com',
                'password' => 'Candidate@123',
                'role' => 'candidate',
                'is_active' => true,
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Candidate 2',
                'email' => 'candidate2@example.com',
                'password' => 'Candidate@123',
                'role' => 'candidate',
                'is_active' => true,
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Enterprise 1',
                'email' => 'enterprise1@example.com',
                'password' => 'Enterprise@123',
                'role' => 'enterprise',
                'is_active' => true,
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Staff Member',
                'email' => 'staff1@atlass-jobs.ma',
                'password' => 'Staff@123',
                'role' => 'staff',
                'is_active' => true,
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Admin',
                'email' => 'admin@atlass-jobs.ma',
                'password' => 'Admin@123',
                'role' => 'admin',
                'is_active' => true,
                'email_verified_at' => now(),
            ],
        ];

        foreach ($users as $userData) {
            User::firstOrCreate(['email' => $userData['email']], $userData);
        }

        $this->command->info('Seeded ' . count($users) . ' users');
    }
}
