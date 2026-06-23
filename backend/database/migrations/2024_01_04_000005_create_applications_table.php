<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('applications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('job_offer_id')->constrained()->onDelete('cascade');
            $table->foreignId('cv_file_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('video_cv_id')->nullable()->constrained('video_cvs')->nullOnDelete();
            $table->text('cover_letter')->nullable();
            $table->enum('status', [
                'pending',
                'staff_approved',
                'admin_approved',
                'interview_scheduled',
                'accepted',
                'rejected',
            ])->default('pending');
            $table->text('rejection_reason')->nullable();
            $table->foreignId('reviewed_by_staff_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('reviewed_by_admin_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('staff_reviewed_at')->nullable();
            $table->timestamp('admin_reviewed_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('applications');
    }
};
