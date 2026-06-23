<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\Interview;
use App\Models\User;
use App\Models\Company;
use App\Models\JobOffer;
use App\Models\ActivityLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    /**
     * Get all candidates with details
     */
    public function candidates(Request $request)
    {
        $candidates = User::where('role', 'candidate')
            ->with(['profile.category', 'applications'])
            ->withCount('applications')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json($candidates);
    }

    /**
     * Get all enterprises with details
     */
    public function enterprises(Request $request)
    {
        $enterprises = User::where('role', 'enterprise')
            ->with(['company'])
            ->withCount('jobOffers')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json($enterprises);
    }

    /**
     * Get all interviews with optional date filters
     */
    public function interviews(Request $request)
    {
        $query = Interview::with(['application.user', 'application.jobOffer', 'scheduledBy'])
            ->orderBy('scheduled_at', 'asc');

        $filter = $request->get('filter'); // this_week, this_month, this_year, custom
        $date   = $request->get('date');   // specific date YYYY-MM-DD

        if ($filter === 'this_week') {
            $query->whereBetween('scheduled_at', [now()->startOfWeek(), now()->endOfWeek()]);
        } elseif ($filter === 'this_month') {
            $query->whereBetween('scheduled_at', [now()->startOfMonth(), now()->endOfMonth()]);
        } elseif ($filter === 'this_year') {
            $query->whereBetween('scheduled_at', [now()->startOfYear(), now()->endOfYear()]);
        } elseif ($filter === 'custom' && $date) {
            $query->whereDate('scheduled_at', $date);
        }

        return response()->json($query->paginate(20));
    }

    /**
     * Get all job offers with status filter
     */
    public function jobOffers(Request $request)
    {
        $query = JobOffer::with(['user', 'category'])
            ->withCount('applications')
            ->orderBy('created_at', 'desc');

        $status = $request->get('status'); // active, expired, all
        if ($status === 'active') {
            $query->where('status', 'approved')->where('deadline', '>=', now());
        } elseif ($status === 'expired') {
            $query->where(function($q) {
                $q->where('status', 'expired')->orWhere('deadline', '<', now());
            });
        }

        return response()->json($query->paginate(20));
    }

    /**
     * Get dashboard statistics
     */
    public function dashboard(Request $request)
    {
        $stats = [
            'total_candidates' => User::where('role', 'candidate')->count(),
            'total_enterprises' => User::where('role', 'enterprise')->count(),
            'pending_candidate_requests' => Application::where('status', 'staff_approved')->count(),
            'pending_company_requests' => Company::where('approval_status', 'pending')->count(),
            'total_interviews' => Interview::count(),
            'active_job_offers' => JobOffer::where('status', 'approved')
                ->where('deadline', '>=', now())
                ->count(),
        ];

        return response()->json($stats);
    }

    /**
     * Get candidate requests (staff-approved applications)
     */
    public function candidateRequests(Request $request)
    {
        $query = Application::where('status', 'staff_approved')
            ->with([
                'user',
                'jobOffer.category',
                'jobOffer.company',
                'cvFile',
                'videoCv',
                'reviewedByStaff'
            ])
            ->orderBy('staff_reviewed_at', 'asc');

        // Filter by category if provided
        if ($request->has('category_id')) {
            $query->whereHas('jobOffer', function($q) use ($request) {
                $q->where('category_id', $request->category_id);
            });
        }

        $applications = $query->paginate(20);

        return response()->json($applications);
    }

    /**
     * Get company requests (pending approval)
     */
    public function companyRequests(Request $request)
    {
        $companies = Company::where('approval_status', 'pending')
            ->with('user')
            ->orderBy('created_at', 'asc')
            ->paginate(20);

        return response()->json($companies);
    }

    /**
     * Approve candidate application
     */
    public function approveCandidate(Request $request, $id)
    {
        $application = Application::findOrFail($id);

        $application->update([
            'status' => 'admin_approved',
            'reviewed_by_admin_id' => $request->user()->id,
            'admin_reviewed_at' => now(),
        ]);

        // Log activity
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'approve_candidate',
            'target_type' => 'Application',
            'target_id' => $application->id,
            'description' => 'Admin approved candidate application',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        // TODO: Send notification to candidate

        return response()->json([
            'message' => 'Candidate application approved successfully.',
            'application' => $application,
        ]);
    }

    /**
     * Delete candidate application
     */
    public function deleteCandidate(Request $request, $id)
    {
        $validated = $request->validate([
            'reason' => 'nullable|string|max:500',
        ]);

        $application = Application::findOrFail($id);

        // Log activity before deletion
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'delete_candidate',
            'target_type' => 'Application',
            'target_id' => $application->id,
            'description' => 'Admin deleted candidate application' . ($validated['reason'] ?? ''),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'metadata' => [
                'user_id' => $application->user_id,
                'reason' => $validated['reason'] ?? null,
            ],
        ]);

        // Delete related interview if exists
        Interview::where('application_id', $application->id)->delete();

        $application->delete();

        // TODO: Send notification to candidate

        return response()->json([
            'message' => 'Candidate application deleted successfully.',
        ]);
    }

    /**
     * Schedule interview for candidate
     */
    public function scheduleInterview(Request $request, $id)
    {
        $validated = $request->validate([
            'scheduled_at' => 'required|date|after:now',
            'location' => 'nullable|string|max:255',
            'notes' => 'nullable|string|max:1000',
        ]);

        $application = Application::findOrFail($id);

        $interview = Interview::create([
            'application_id' => $application->id,
            'scheduled_at' => $validated['scheduled_at'],
            'location' => $validated['location'] ?? null,
            'notes' => $validated['notes'] ?? null,
            'scheduled_by' => $request->user()->id,
        ]);

        $application->update([
            'status' => 'interview_scheduled',
        ]);

        // Log activity
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'schedule_interview',
            'target_type' => 'Interview',
            'target_id' => $interview->id,
            'description' => 'Admin scheduled interview',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        // TODO: Send notification to candidate

        return response()->json([
            'message' => 'Interview scheduled successfully.',
            'interview' => $interview,
        ]);
    }

    /**
     * Modify interview date
     */
    public function modifyInterview(Request $request, $id)
    {
        $validated = $request->validate([
            'scheduled_at' => 'required|date|after:now',
            'location' => 'nullable|string|max:255',
            'notes' => 'nullable|string|max:1000',
        ]);

        $interview = Interview::findOrFail($id);
        $oldDate = $interview->scheduled_at;

        $interview->update($validated);

        // Log activity
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'modify_interview',
            'target_type' => 'Interview',
            'target_id' => $interview->id,
            'description' => 'Admin modified interview date',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'metadata' => [
                'old_date' => $oldDate,
                'new_date' => $validated['scheduled_at'],
            ],
        ]);

        // TODO: Send notification to candidate about date change

        return response()->json([
            'message' => 'Interview date modified successfully.',
            'interview' => $interview,
        ]);
    }

    /**
     * Approve company
     */
    public function approveCompany(Request $request, $id)
    {
        $company = Company::findOrFail($id);

        $company->update([
            'approval_status' => 'approved',
            'approved_by' => $request->user()->id,
            'approved_at' => now(),
        ]);

        // Log activity
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'approve_company',
            'target_type' => 'Company',
            'target_id' => $company->id,
            'description' => 'Admin approved company',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        // TODO: Send notification to company

        return response()->json([
            'message' => 'Company approved successfully.',
            'company' => $company,
        ]);
    }

    /**
     * Delete company request
     */
    public function deleteCompany(Request $request, $id)
    {
        $validated = $request->validate([
            'reason' => 'nullable|string|max:500',
        ]);

        $company = Company::findOrFail($id);

        // Log activity
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'delete_company',
            'target_type' => 'Company',
            'target_id' => $company->id,
            'description' => 'Admin deleted company request',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'metadata' => [
                'user_id' => $company->user_id,
                'reason' => $validated['reason'] ?? null,
            ],
        ]);

        $company->delete();

        // TODO: Send notification to company

        return response()->json([
            'message' => 'Company request deleted successfully.',
        ]);
    }
}
