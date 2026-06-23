<?php

namespace App\Http\Controllers\Enterprise;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\Category;
use App\Models\JobOffer;
use Illuminate\Http\Request;

class JobOfferController extends Controller
{
    public function index(Request $request)
    {
        $jobs = JobOffer::where('user_id', $request->user()->id)
            ->with(['category'])
            ->withCount('applications')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json($jobs);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'           => 'required|string|max:255',
            'description'     => 'required|string',
            'category_id'     => 'required|exists:categories,id',
            'city'            => 'required|string|max:100',
            'type'            => 'required|in:CDI,CDD,Stage',
            'deadline'        => 'required|date|after:today',
            'skills_required' => 'nullable|array',
            'skills_required.*' => 'string|max:100',
        ]);

        $job = JobOffer::create([
            ...$validated,
            'user_id' => $request->user()->id,
            'status'  => JobOffer::STATUS_APPROVED, // auto-approve for now
        ]);

        return response()->json([
            'message'   => 'Job offer created successfully.',
            'job_offer' => $job->load('category'),
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $job = JobOffer::where('user_id', $request->user()->id)->findOrFail($id);

        $validated = $request->validate([
            'title'           => 'sometimes|string|max:255',
            'description'     => 'sometimes|string',
            'category_id'     => 'sometimes|exists:categories,id',
            'city'            => 'sometimes|string|max:100',
            'type'            => 'sometimes|in:CDI,CDD,Stage',
            'deadline'        => 'sometimes|date|after:today',
            'skills_required' => 'nullable|array',
        ]);

        $job->update($validated);

        return response()->json(['message' => 'Job offer updated.', 'job_offer' => $job->load('category')]);
    }

    public function destroy(Request $request, $id)
    {
        $job = JobOffer::where('user_id', $request->user()->id)->findOrFail($id);
        $job->delete();
        return response()->json(['message' => 'Job offer deleted.']);
    }

    // Applications for this enterprise's jobs
    public function applications(Request $request)
    {
        $status = $request->get('status'); // pending, accepted, rejected

        $query = Application::whereHas('jobOffer', fn($q) => $q->where('user_id', $request->user()->id))
            ->with(['user.profile', 'jobOffer', 'cvFile'])
            ->orderBy('created_at', 'desc');

        if ($status === 'pending') {
            $query->where('status', 'pending');
        } elseif ($status === 'accepted') {
            $query->where('status', 'accepted');
        } elseif ($status === 'rejected') {
            $query->where('status', 'rejected');
        }

        return response()->json($query->paginate(20));
    }

    public function acceptApplication(Request $request, $id)
    {
        $application = Application::whereHas('jobOffer', fn($q) => $q->where('user_id', $request->user()->id))
            ->findOrFail($id);

        $application->update(['status' => 'accepted']);

        return response()->json(['message' => 'Application accepted.', 'application' => $application]);
    }

    public function rejectApplication(Request $request, $id)
    {
        $validated = $request->validate(['reason' => 'nullable|string|max:500']);

        $application = Application::whereHas('jobOffer', fn($q) => $q->where('user_id', $request->user()->id))
            ->findOrFail($id);

        $application->update([
            'status'           => 'rejected',
            'rejection_reason' => $validated['reason'] ?? null,
        ]);

        return response()->json(['message' => 'Application rejected.', 'application' => $application]);
    }

    public function scheduleInterview(Request $request, $id)
    {
        $validated = $request->validate([
            'scheduled_at' => 'required|date|after:now',
            'location'     => 'nullable|string|max:255',
            'notes'        => 'nullable|string|max:1000',
        ]);

        $application = Application::whereHas('jobOffer', fn($q) => $q->where('user_id', $request->user()->id))
            ->findOrFail($id);

        // Delete existing interview if rescheduling
        \App\Models\Interview::where('application_id', $application->id)->delete();

        $interview = \App\Models\Interview::create([
            'application_id' => $application->id,
            'scheduled_at'   => $validated['scheduled_at'],
            'location'       => $validated['location'] ?? null,
            'notes'          => $validated['notes'] ?? null,
            'scheduled_by'   => $request->user()->id,
        ]);

        $application->update(['status' => 'interview_scheduled']);

        return response()->json([
            'message'   => 'Entretien planifié avec succès.',
            'interview' => $interview,
        ]);
    }

    public function closeJobOffer(Request $request, $id)
    {
        $job = JobOffer::where('user_id', $request->user()->id)->findOrFail($id);
        $job->update(['status' => 'expired']);
        return response()->json(['message' => 'Offre clôturée.', 'job_offer' => $job]);
    }
}
