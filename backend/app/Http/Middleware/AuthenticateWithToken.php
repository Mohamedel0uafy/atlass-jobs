<?php

namespace App\Http\Middleware;

use App\Models\PersonalAccessToken;
use App\Models\User;
use Closure;
use Illuminate\Http\Request;

class AuthenticateWithToken
{
    public function handle(Request $request, Closure $next)
    {
        $token = $request->bearerToken();

        if (!$token) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        $hashedToken = hash('sha256', $token);
        $accessToken = PersonalAccessToken::where('token', $hashedToken)->first();

        if (!$accessToken) {
            return response()->json(['message' => 'Invalid token.'], 401);
        }

        // Update last used timestamp
        $accessToken->update(['last_used_at' => now()]);

        // Find and set the user
        $user = User::find($accessToken->tokenable_id);

        if (!$user) {
            return response()->json(['message' => 'User not found.'], 401);
        }

        // Set the authenticated user
        $request->setUserResolver(function () use ($user) {
            return $user;
        });

        return $next($request);
    }
}
