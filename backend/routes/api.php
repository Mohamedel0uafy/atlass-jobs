<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Candidate\ApplicationController as CandidateApplicationController;
use App\Http\Controllers\Candidate\ProfileController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\JobOfferController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::prefix('v1')->group(function () {
    // Authentication
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login']);
    
    // Public job listings
    Route::get('/jobs', [JobOfferController::class, 'index']);
    Route::get('/jobs/{id}', [JobOfferController::class, 'show']);
    
    // Public categories
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/categories/{id}', [CategoryController::class, 'show']);
    
    // Protected routes
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        // Notifications
        Route::get('/notifications', function(\Illuminate\Http\Request $req) {
            $notifs = \App\Models\Notification::where('user_id', $req->user()->id)
                ->orderBy('created_at', 'desc')->take(10)->get();
            $unread = \App\Models\Notification::where('user_id', $req->user()->id)->where('is_read', false)->count();

            // Add navigation link based on role and type
            $role = $req->user()->role;
            $notifs->transform(function($n) use ($role) {
                $n->link = match(true) {
                    $n->type === 'application' && $role === 'candidate'   => '/applications',
                    $n->type === 'interview'   && $role === 'candidate'   => '/applications',
                    $n->type === 'application' && $role === 'enterprise'  => '/enterprise/dashboard',
                    $n->type === 'interview'   && $role === 'enterprise'  => '/enterprise/dashboard',
                    $n->type === 'company'     && $role === 'admin'       => '/admin/company-requests',
                    $n->type === 'candidate'   && $role === 'admin'       => '/admin/candidate-requests',
                    $role === 'admin'                                      => '/admin',
                    $role === 'staff'                                      => '/staff/dashboard',
                    default                                                => null,
                };
                return $n;
            });

            return response()->json(['notifications' => $notifs, 'unread_count' => $unread]);
        });
        Route::post('/notifications/{id}/read', function($id, \Illuminate\Http\Request $req) {
            \App\Models\Notification::where('id', $id)->where('user_id', $req->user()->id)->update(['is_read' => true, 'read_at' => now()]);
            return response()->json(['message' => 'Marqué comme lu']);
        });
        Route::post('/notifications/read-all', function(\Illuminate\Http\Request $req) {
            \App\Models\Notification::where('user_id', $req->user()->id)->update(['is_read' => true, 'read_at' => now()]);
            return response()->json(['message' => 'Toutes les notifications marquées comme lues']);
        });
        
        // Candidate routes
        Route::middleware(['role:candidate'])->prefix('candidate')->group(function () {
            Route::get('/profile', [ProfileController::class, 'show']);
            Route::post('/profile', [ProfileController::class, 'store']);
            Route::post('/profile/photo', [ProfileController::class, 'uploadPhoto']);
            
            Route::get('/applications', [CandidateApplicationController::class, 'index']);
            Route::post('/apply/{jobOfferId}', [CandidateApplicationController::class, 'store']);
            Route::get('/applications/{id}', [CandidateApplicationController::class, 'show']);
        });
        
        // Enterprise routes
        Route::middleware(['role:enterprise'])->prefix('enterprise')->group(function () {
            Route::get('/job-offers', [App\Http\Controllers\Enterprise\JobOfferController::class, 'index']);
            Route::post('/job-offers', [App\Http\Controllers\Enterprise\JobOfferController::class, 'store']);
            Route::put('/job-offers/{id}', [App\Http\Controllers\Enterprise\JobOfferController::class, 'update']);
            Route::delete('/job-offers/{id}', [App\Http\Controllers\Enterprise\JobOfferController::class, 'destroy']);
            Route::post('/job-offers/{id}/close', [App\Http\Controllers\Enterprise\JobOfferController::class, 'closeJobOffer']);

            Route::get('/applications', [App\Http\Controllers\Enterprise\JobOfferController::class, 'applications']);
            Route::post('/applications/{id}/accept', [App\Http\Controllers\Enterprise\JobOfferController::class, 'acceptApplication']);
            Route::post('/applications/{id}/reject', [App\Http\Controllers\Enterprise\JobOfferController::class, 'rejectApplication']);
            Route::post('/applications/{id}/schedule-interview', [App\Http\Controllers\Enterprise\JobOfferController::class, 'scheduleInterview']);
        });
        
        // Staff routes
        Route::middleware(['role:staff'])->prefix('staff')->group(function () {
            // CV Moderation
            Route::get('/cv-queue', [App\Http\Controllers\Staff\ModerationController::class, 'cvQueue']);
            Route::post('/cv/{id}/approve', [App\Http\Controllers\Staff\ModerationController::class, 'approveCV']);
            Route::delete('/cv/{id}', [App\Http\Controllers\Staff\ModerationController::class, 'deleteCV']);
            
            // Video Moderation
            Route::get('/video-queue', [App\Http\Controllers\Staff\ModerationController::class, 'videoQueue']);
            Route::post('/video/{id}/approve', [App\Http\Controllers\Staff\ModerationController::class, 'approveVideo']);
            Route::delete('/video/{id}', [App\Http\Controllers\Staff\ModerationController::class, 'deleteVideo']);
            
            // Photo Moderation
            Route::get('/photo-queue', [App\Http\Controllers\Staff\ModerationController::class, 'photoQueue']);
            Route::post('/photo/{id}/approve', [App\Http\Controllers\Staff\ModerationController::class, 'approvePhoto']);
            Route::delete('/photo/{id}', [App\Http\Controllers\Staff\ModerationController::class, 'deletePhoto']);
            
            // Activity Log
            Route::get('/activity-log', [App\Http\Controllers\Staff\ModerationController::class, 'activityLog']);
        });
        
        // Admin routes
        Route::middleware(['role:admin'])->prefix('admin')->group(function () {
            // Dashboard
            Route::get('/dashboard', [App\Http\Controllers\Admin\AdminController::class, 'dashboard']);
            
            // Users lists
            Route::get('/candidates', [App\Http\Controllers\Admin\AdminController::class, 'candidates']);
            Route::get('/enterprises', [App\Http\Controllers\Admin\AdminController::class, 'enterprises']);

            // Interviews & Job Offers
            Route::get('/interviews', [App\Http\Controllers\Admin\AdminController::class, 'interviews']);
            Route::get('/job-offers', [App\Http\Controllers\Admin\AdminController::class, 'jobOffers']);
            
            // Candidate Requests (staff-approved applications)
            Route::get('/candidate-requests', [App\Http\Controllers\Admin\AdminController::class, 'candidateRequests']);
            Route::post('/candidate-requests/{id}/approve', [App\Http\Controllers\Admin\AdminController::class, 'approveCandidate']);
            Route::delete('/candidate-requests/{id}', [App\Http\Controllers\Admin\AdminController::class, 'deleteCandidate']);
            
            // Interview Management
            Route::post('/candidate-requests/{id}/schedule-interview', [App\Http\Controllers\Admin\AdminController::class, 'scheduleInterview']);
            Route::put('/interviews/{id}', [App\Http\Controllers\Admin\AdminController::class, 'modifyInterview']);
            
            // Company Requests
            Route::get('/company-requests', [App\Http\Controllers\Admin\AdminController::class, 'companyRequests']);
            Route::post('/company-requests/{id}/approve', [App\Http\Controllers\Admin\AdminController::class, 'approveCompany']);
            Route::delete('/company-requests/{id}', [App\Http\Controllers\Admin\AdminController::class, 'deleteCompany']);
        });
    });
});
