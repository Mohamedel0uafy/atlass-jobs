<?php

namespace App\Http\Controllers\Candidate;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\JobOffer;
use Illuminate\Http\Request;

class ApplicationController extends Controller
{
    public function index(Request $request)
    {
        $applications = Application::where('user_id', $request->user()->id)
            ->with(['jobOffer', 'cvFile', 'videoCv', 'interview'])
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json($applications);
    }

    public function store(Request $request, $jobOfferId)
    {
        $jobOffer = JobOffer::findOrFail($jobOfferId);

        if ($jobOffer->isExpired()) {
            return response()->json(['message' => 'This job offer has expired.'], 400);
        }

        $existingApplication = Application::where('user_id', $request->user()->id)
            ->where('job_offer_id', $jobOfferId)
            ->first();

        if ($existingApplication) {
            return response()->json(['message' => 'You have already applied to this job.'], 400);
        }

        $validated = $request->validate([
            'cv_file_id'   => 'nullable|exists:cv_files,id',
            'video_cv_id'  => 'nullable|exists:video_cvs,id',
            'cover_letter' => 'nullable|string|max:2000',
        ]);

        $application = Application::create([
            'user_id'      => $request->user()->id,
            'job_offer_id' => $jobOfferId,
            'cv_file_id'   => $validated['cv_file_id'] ?? null,
            'video_cv_id'  => $validated['video_cv_id'] ?? null,
            'cover_letter' => $validated['cover_letter'] ?? null,
            'status'       => Application::STATUS_PENDING,
        ]);

        return response()->json([
            'message' => 'Application submitted successfully.',
            'application' => $application,
        ], 201);
    }

    public function show(Request $request, $id)
    {
        $application = Application::with(['jobOffer', 'cvFile', 'videoCv', 'interview'])
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json($application);
    }
}
