<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class Require2FA
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (!$user || !$user->isAdmin()) {
            return response()->json(['message' => 'Unauthorized.'], 403);
        }

        // If admin has no 2FA secret configured, allow through (setup not enforced yet)
        if (!$user->google2fa_secret) {
            return $next($request);
        }

        // Check for 2FA verification via token ability
        $token = $user->currentAccessToken();
        if (!$token || !in_array('2fa-verified', $token->abilities ?? [])) {
            return response()->json([
                'message' => '2FA verification required.',
                'requires_2fa_verification' => true,
            ], 403);
        }

        return $next($request);
    }
}
