<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    protected $fillable = [
        'user_id',
        'category_id',
        'full_name',
        'phone',
        'city',
        'date_of_birth',
        'bio',
        'skills',
        'education',
        'work_experience',
        'cv_path',
        'video_cv_path',
        'profile_photo',
        'cv_moderation_status',
        'video_moderation_status',
        'photo_moderation_status',
    ];

    protected $casts = [
        'skills' => 'array',
        'education' => 'array',
        'work_experience' => 'array',
        'date_of_birth' => 'date',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function cvFiles()
    {
        return $this->hasMany(CvFile::class);
    }

    public function videoCvs()
    {
        return $this->hasMany(VideoCv::class);
    }
}
