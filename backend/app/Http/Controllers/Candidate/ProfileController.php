<?php

namespace App\Http\Controllers\Candidate;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProfileController extends Controller
{
    public function show(Request $request)
    {
        $profile = $request->user()->profile()->with('category')->first();
        
        if (!$profile) {
            return response()->json(['message' => 'Profile not found.'], 404);
        }

        return response()->json($profile);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'full_name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'city' => 'required|string|max:100',
            'date_of_birth' => 'required|date|before:today',
            'category_id' => 'required|exists:categories,id',
            'education' => 'nullable|string',
            'work_experience' => 'nullable|string',
            'skills' => 'nullable|string',
            'bio' => 'nullable|string|max:1000',
        ]);

        // Parse JSON strings if they exist
        if (isset($validated['education']) && is_string($validated['education'])) {
            $validated['education'] = json_decode($validated['education'], true);
        }
        if (isset($validated['work_experience']) && is_string($validated['work_experience'])) {
            $validated['work_experience'] = json_decode($validated['work_experience'], true);
        }
        if (isset($validated['skills']) && is_string($validated['skills'])) {
            $validated['skills'] = json_decode($validated['skills'], true);
        }

        $profile = $request->user()->profile()->updateOrCreate(
            ['user_id' => $request->user()->id],
            $validated
        );

        return response()->json([
            'message' => 'Profile saved successfully.',
            'profile' => $profile,
        ]);
    }

    public function uploadPhoto(Request $request)
    {
        $request->validate([
            'photo' => 'required|image|mimes:jpeg,png|max:2048',
        ]);

        $file = $request->file('photo');
        $filename = uniqid() . '.' . $file->getClientOriginalExtension();
        $path = $file->storeAs('profile-photos', $filename, 'public');

        $profile = $request->user()->profile;
        $profile->update([
            'profile_photo' => $path,
            'photo_moderation_status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Photo uploaded. Pending moderation.',
            'path' => $path,
        ]);
    }
}
