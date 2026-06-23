<?php

namespace App\Http\Controllers;

use App\Models\JobOffer;
use Illuminate\Http\Request;

class JobOfferController extends Controller
{
    public function index(Request $request)
    {
        $query = JobOffer::active()
            ->with(['company', 'category']);

        if ($request->has('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->has('city')) {
            $query->where('city', $request->city);
        }

        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        if ($request->has('search')) {
            $query->where(function($q) use ($request) {
                $q->where('title', 'like', '%' . $request->search . '%')
                  ->orWhere('description', 'like', '%' . $request->search . '%');
            });
        }

        $jobs = $query->orderBy('created_at', 'desc')->paginate(20);

        return response()->json($jobs);
    }

    public function show($id)
    {
        $job = JobOffer::with(['company', 'category'])
            ->findOrFail($id);

        if ($job->status !== JobOffer::STATUS_APPROVED) {
            abort(404);
        }

        $job->increment('views_count');

        return response()->json($job);
    }
}
