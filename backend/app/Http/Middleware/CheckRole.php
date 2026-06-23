<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        if (!$request->user()) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        if ($request->user()->role !== $role) {
            return response()->json([
                'message' => 'Unauthorized. Insufficient permissions.'
            ], 403);
        }

        if (!$request->user()->is_active) {
            return response()->json([
                'message' => 'Account is deactivated.'
            ], 403);
        }

        if ($request->user()->isAccountLocked()) {
            return response()->json([
                'message' => 'Account is temporarily locked due to multiple failed login attempts.'
            ], 403);
        }

        return $next($request);
    }
}
