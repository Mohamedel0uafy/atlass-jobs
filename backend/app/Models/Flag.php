<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Flag extends Model
{
    const TYPE_DUPLICATE_CV = 'duplicate_cv';
    const TYPE_SPAM_KEYWORD = 'spam_keyword';
    const TYPE_SUSPICIOUS_EMAIL = 'suspicious_email';
    const TYPE_MANUAL = 'manual';

    const STATUS_PENDING = 'pending';
    const STATUS_CONFIRMED = 'confirmed';
    const STATUS_DISMISSED = 'dismissed';

    protected $fillable = [
        'flaggable_type',
        'flaggable_id',
        'type',
        'reason',
        'flagged_by',
        'status',
        'resolved_by',
        'resolved_at',
    ];

    protected $casts = [
        'resolved_at' => 'datetime',
    ];

    public function flaggedBy()
    {
        return $this->belongsTo(User::class, 'flagged_by');
    }

    public function resolvedBy()
    {
        return $this->belongsTo(User::class, 'resolved_by');
    }

    public function scopePending($query)
    {
        return $query->where('status', self::STATUS_PENDING);
    }
}
