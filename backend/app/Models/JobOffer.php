<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobOffer extends Model
{
    const TYPE_CDI = 'CDI';
    const TYPE_CDD = 'CDD';
    const TYPE_STAGE = 'Stage';

    const STATUS_PENDING = 'pending_admin_approval';
    const STATUS_APPROVED = 'approved';
    const STATUS_REJECTED = 'rejected';
    const STATUS_EXPIRED = 'expired';

    protected $fillable = [
        'user_id',
        'company_id',
        'title',
        'description',
        'skills_required',
        'category_id',
        'city',
        'type',
        'deadline',
        'status',
        'rejection_reason',
        'views_count',
    ];

    protected $casts = [
        'skills_required' => 'array',
        'deadline' => 'date',
        'views_count' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function company()
    {
        return $this->belongsTo(Company::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function applications()
    {
        return $this->hasMany(Application::class);
    }

    public function scopeApproved($query)
    {
        return $query->where('status', self::STATUS_APPROVED);
    }

    public function scopeActive($query)
    {
        return $query->where('status', self::STATUS_APPROVED)
                     ->where('deadline', '>=', now());
    }

    public function isExpired(): bool
    {
        return $this->deadline < now();
    }
}
