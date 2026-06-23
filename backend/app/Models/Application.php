<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Application extends Model
{
    const STATUS_PENDING = 'pending';
    const STATUS_STAFF_APPROVED = 'staff_approved';
    const STATUS_ADMIN_APPROVED = 'admin_approved';
    const STATUS_INTERVIEW_SCHEDULED = 'interview_scheduled';
    const STATUS_ACCEPTED = 'accepted';
    const STATUS_REJECTED = 'rejected';

    protected $fillable = [
        'user_id',
        'job_offer_id',
        'cv_file_id',
        'video_cv_id',
        'cover_letter',
        'status',
        'rejection_reason',
        'reviewed_by_staff_id',
        'reviewed_by_admin_id',
        'staff_reviewed_at',
        'admin_reviewed_at',
    ];

    protected $casts = [
        'staff_reviewed_at' => 'datetime',
        'admin_reviewed_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function jobOffer()
    {
        return $this->belongsTo(JobOffer::class);
    }

    public function cvFile()
    {
        return $this->belongsTo(CvFile::class);
    }

    public function videoCv()
    {
        return $this->belongsTo(VideoCv::class);
    }

    public function reviewedByStaff()
    {
        return $this->belongsTo(User::class, 'reviewed_by_staff_id');
    }

    public function reviewedByAdmin()
    {
        return $this->belongsTo(User::class, 'reviewed_by_admin_id');
    }

    public function interview()
    {
        return $this->hasOne(Interview::class);
    }

    public function scopePending($query)
    {
        return $query->where('status', self::STATUS_PENDING);
    }

    public function scopeStaffApproved($query)
    {
        return $query->where('status', self::STATUS_STAFF_APPROVED);
    }

    public function scopeAdminApproved($query)
    {
        return $query->where('status', self::STATUS_ADMIN_APPROVED);
    }
}
