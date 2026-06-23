<?php

namespace App\Http\Controllers\Staff;

use App\Http\Controllers\Controller;
use App\Models\Application;
use App\Models\CvFile;
use App\Models\VideoCv;
use App\Models\Profile;
use App\Models\ActivityLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ModerationController extends Controller
{
    /**
     * Get CV review queue (pending staff review)
     */
    public function cvQueue(Request $request)
    {
        $cvs = CvFile::where('moderation_status', 'pending')
            ->with(['user', 'profile'])
            ->orderBy('created_at', 'asc')
            ->paginate(20);

        return response()->json($cvs);
    }

    /**
     * Get video CV review queue
     */
    public function videoQueue(Request $request)
    {
        $videos = VideoCv::where('moderation_status', 'pending')
            ->with(['user', 'profile'])
            ->orderBy('created_at', 'asc')
            ->paginate(20);

        return response()->json($videos);
    }

    /**
     * Get photo review queue
     */
    public function photoQueue(Request $request)
    {
        $profiles = Profile::where('photo_moderation_status', 'pending')
            ->whereNotNull('profile_photo')
            ->with('user')
            ->orderBy('updated_at', 'asc')
            ->paginate(20);

        return response()->json($profiles);
    }

    /**
     * Approve CV - sends to admin queue
     */
    public function approveCV(Request $request, $id)
    {
        $cv = CvFile::findOrFail($id);

        $cv->update([
            'moderation_status' => 'approved',
            'moderated_by' => $request->user()->id,
            'moderated_at' => now(),
        ]);

        // Update related application status to staff_approved
        $applications = Application::where('cv_file_id', $cv->id)
            ->where('status', 'pending')
            ->get();

        foreach ($applications as $application) {
            $application->update([
                'status' => 'staff_approved',
                'reviewed_by_staff_id' => $request->user()->id,
                'staff_reviewed_at' => now(),
            ]);
        }

        // Log activity
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'approve_cv',
            'target_type' => 'CvFile',
            'target_id' => $cv->id,
            'description' => 'Staff approved CV',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return response()->json([
            'message' => 'CV approved successfully. Sent to admin queue.',
            'cv' => $cv,
        ]);
    }

    /**
     * Delete CV - removes inappropriate content
     */
    public function deleteCV(Request $request, $id)
    {
        $validated = $request->validate([
            'reason' => 'required|string|max:500',
        ]);

        $cv = CvFile::findOrFail($id);

        // Delete file from storage
        if ($cv->storage_path) {
            Storage::delete($cv->storage_path);
        }

        // Delete related applications
        Application::where('cv_file_id', $cv->id)->delete();

        // Log activity before deletion
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'delete_cv',
            'target_type' => 'CvFile',
            'target_id' => $cv->id,
            'description' => 'Staff deleted CV: ' . $validated['reason'],
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'metadata' => [
                'user_id' => $cv->user_id,
                'reason' => $validated['reason'],
            ],
        ]);

        // Delete CV record
        $cv->delete();

        return response()->json([
            'message' => 'CV deleted successfully.',
        ]);
    }

    /**
     * Approve video CV
     */
    public function approveVideo(Request $request, $id)
    {
        $video = VideoCv::findOrFail($id);

        $video->update([
            'moderation_status' => 'approved',
            'moderated_by' => $request->user()->id,
            'moderated_at' => now(),
        ]);

        // Log activity
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'approve_video',
            'target_type' => 'VideoCv',
            'target_id' => $video->id,
            'description' => 'Staff approved video CV',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return response()->json([
            'message' => 'Video CV approved successfully.',
            'video' => $video,
        ]);
    }

    /**
     * Delete video CV
     */
    public function deleteVideo(Request $request, $id)
    {
        $validated = $request->validate([
            'reason' => 'required|string|max:500',
        ]);

        $video = VideoCv::findOrFail($id);

        // Delete file from storage
        if ($video->storage_path) {
            Storage::delete($video->storage_path);
        }
        if ($video->thumbnail_path) {
            Storage::delete($video->thumbnail_path);
        }

        // Log activity
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'delete_video',
            'target_type' => 'VideoCv',
            'target_id' => $video->id,
            'description' => 'Staff deleted video CV: ' . $validated['reason'],
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'metadata' => [
                'user_id' => $video->user_id,
                'reason' => $validated['reason'],
            ],
        ]);

        $video->delete();

        return response()->json([
            'message' => 'Video CV deleted successfully.',
        ]);
    }

    /**
     * Approve profile photo
     */
    public function approvePhoto(Request $request, $id)
    {
        $profile = Profile::findOrFail($id);

        $profile->update([
            'photo_moderation_status' => 'approved',
        ]);

        // Log activity
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'approve_photo',
            'target_type' => 'Profile',
            'target_id' => $profile->id,
            'description' => 'Staff approved profile photo',
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return response()->json([
            'message' => 'Profile photo approved successfully.',
            'profile' => $profile,
        ]);
    }

    /**
     * Delete profile photo
     */
    public function deletePhoto(Request $request, $id)
    {
        $validated = $request->validate([
            'reason' => 'required|string|max:500',
        ]);

        $profile = Profile::findOrFail($id);

        // Delete file from storage
        if ($profile->profile_photo) {
            Storage::delete($profile->profile_photo);
        }

        $profile->update([
            'profile_photo' => null,
            'photo_moderation_status' => 'rejected',
        ]);

        // Log activity
        ActivityLog::create([
            'actor_id' => $request->user()->id,
            'action' => 'delete_photo',
            'target_type' => 'Profile',
            'target_id' => $profile->id,
            'description' => 'Staff deleted profile photo: ' . $validated['reason'],
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
            'metadata' => [
                'user_id' => $profile->user_id,
                'reason' => $validated['reason'],
            ],
        ]);

        return response()->json([
            'message' => 'Profile photo deleted successfully.',
        ]);
    }

    /**
     * Get staff activity log
     */
    public function activityLog(Request $request)
    {
        $logs = ActivityLog::where('actor_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->paginate(50);

        return response()->json($logs);
    }
}
