<?php

require __DIR__ . '/backend/vendor/autoload.php';

$app = require_once __DIR__ . '/backend/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

echo "Testing SQLite Authentication\n";
echo "==============================\n\n";

// Test database connection
try {
    $users = \App\Models\User::count();
    echo "✅ Database connected! Users: $users\n\n";
} catch (Exception $e) {
    echo "❌ Database error: " . $e->getMessage() . "\n";
    exit(1);
}

// Test login
echo "Testing login...\n";
$user = \App\Models\User::where('email', 'candidate1@example.com')->first();

if (!$user) {
    echo "❌ User not found!\n";
    exit(1);
}

echo "✅ User found: {$user->name} ({$user->email})\n";

// Test password
if (\Illuminate\Support\Facades\Hash::check('Candidate@123', $user->password)) {
    echo "✅ Password correct!\n";
} else {
    echo "❌ Password incorrect!\n";
    exit(1);
}

// Test token creation
try {
    $token = $user->createToken('test-token')->plainTextToken;
    echo "✅ Token created: " . substr($token, 0, 20) . "...\n";
} catch (Exception $e) {
    echo "❌ Token creation failed: " . $e->getMessage() . "\n";
    exit(1);
}

echo "\n✅ All tests passed! Login should work now.\n";
echo "\nTest in browser:\n";
echo "  URL: http://localhost:5174/login\n";
echo "  Email: candidate1@example.com\n";
echo "  Password: Candidate@123\n";
