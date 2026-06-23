<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VideoCv extends Model
{
    const STATUS_PENDING = 'pending';
    const STATUS_APPROVED = 'approved';
    const STATUS_REJECTED = 'rejected';

    protected $fillable = [
        'profile_id',
        'user_id',
        'original_filename',
        'stored_filename',
        'storage_path',
        'file_size',
        'mime_type',
        'duration',
        'thumbnail_path',
        'moderation_status',
        'rejection_reason',
        'flag_reasons',
        'moderated_by',
        'moderated_at',
        'virus_scan_status',
        'virus_scan_result',
    ];

    protected $casts = [
        'file_size' => 'integer',
        'duration' => 'integer',
        'flag_reasons' => 'array',
        'moderated_at' => 'datetime',
    ];

    public function profile()
    {
        return $this->belongsTo(Profile::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function moderatedBy()
    {
        return $this->belongsTo(User::class, 'moderated_by');
    }

    public function applications()
    {
        return $this->hasMany(Application::class);
    }

    public function scopePending($query)
    {
        return $query->where('moderation_status', self::STATUS_PENDING);
    }

    public function scopeApproved($query)
    {
        return $query->where('moderation_status', self::STATUS_APPROVED);
    }
}
