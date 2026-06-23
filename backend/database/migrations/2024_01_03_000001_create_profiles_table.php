<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('category_id')->nullable()->constrained()->onDelete('set null');
            $table->string('full_name');
            $table->string('phone', 20);
            $table->string('city', 100);
            $table->date('date_of_birth');
            $table->text('bio')->nullable();
            $table->json('skills')->nullable();
            $table->json('education')->nullable();
            $table->json('work_experience')->nullable();
            $table->string('cv_path')->nullable();
            $table->string('video_cv_path')->nullable();
            $table->string('profile_photo')->nullable();
            $table->enum('cv_moderation_status', ['pending', 'approved', 'rejected'])->default('pending');
            $table->enum('video_moderation_status', ['pending', 'approved', 'rejected'])->default('pending');
            $table->enum('photo_moderation_status', ['pending', 'approved', 'rejected'])->default('pending');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('profiles');
    }
};
