# Complete Candidate Dashboard Implementation Plan

## Features to Implement

### 1. ✅ Profile Setup Page (`/profile/setup`)
- Personal information form
- CV upload (PDF)
- Video CV upload (optional, MP4)
- Job category selection
- Skills input
- Education history
- Work experience

### 2. ✅ Job Detail Page (`/jobs/:id`)
- Full job description
- Company information
- Required skills
- Apply button
- Save job button

### 3. ✅ Applications Page (`/applications`)
- List of submitted applications
- Application status tracking
- Application details

### 4. ✅ Saved Jobs Feature
- Save/unsave jobs
- View saved jobs list

### 5. ✅ Dashboard Updates
- Real application count
- Real saved jobs count
- Profile completion percentage

## Database Schema

### Profile Collection
```javascript
{
  user_id: ObjectId,
  full_name: String,
  phone: String,
  city: String,
  date_of_birth: Date,
  category_id: ObjectId,
  cv_file: String,  // File path
  video_cv: String, // File path (optional)
  skills: [String],
  education: [{
    degree: String,
    school: String,
    year: Number
  }],
  work_experience: [{
    title: String,
    company: String,
    duration: String,
    description: String
  }]
}
```

### Application Collection
```javascript
{
  user_id: ObjectId,
  job_offer_id: ObjectId,
  status: String, // pending, approved, rejected, interview
  cover_letter: String,
  cv_file: String,
  applied_at: Date
}
```

### Saved Jobs Collection
```javascript
{
  user_id: ObjectId,
  job_offer_id: ObjectId,
  saved_at: Date
}
```

## API Endpoints Needed

### Profile
- POST `/api/v1/candidate/profile` - Create/Update profile
- GET `/api/v1/candidate/profile` - Get profile
- POST `/api/v1/candidate/profile/photo` - Upload photo
- POST `/api/v1/candidate/profile/cv` - Upload CV
- POST `/api/v1/candidate/profile/video` - Upload video CV

### Applications
- POST `/api/v1/candidate/apply/{jobId}` - Apply to job
- GET `/api/v1/candidate/applications` - List applications
- GET `/api/v1/candidate/applications/{id}` - Get application details

### Saved Jobs
- POST `/api/v1/candidate/jobs/{id}/save` - Save job
- DELETE `/api/v1/candidate/jobs/{id}/unsave` - Unsave job
- GET `/api/v1/candidate/saved-jobs` - List saved jobs

## Implementation Steps

1. Update backend routes and controllers
2. Create profile setup frontend page
3. Create job detail page
4. Implement apply functionality
5. Implement save jobs functionality
6. Update dashboard with real data
7. Create applications page

## File Structure

```
backend/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       └── Candidate/
│   │           ├── ProfileController.php ✅
│   │           ├── ApplicationController.php ✅
│   │           └── SavedJobController.php (new)
│   └── Models/
│       ├── Profile.php ✅
│       ├── Application.php ✅
│       └── SavedJob.php (new)
│
frontend/
├── src/
│   ├── pages/
│   │   └── candidate/
│   │       ├── Dashboard.jsx ✅
│   │       ├── ProfileSetup.jsx (update)
│   │       ├── Applications.jsx (update)
│   │       └── SavedJobs.jsx (new)
│   ├── api/
│   │   ├── profile.js (new)
│   │   ├── applications.js (new)
│   │   └── jobs.js ✅
│   └── components/
│       └── candidate/
│           ├── ProfileForm.jsx (new)
│           ├── CVUpload.jsx (new)
│           └── ApplicationCard.jsx (new)
```

## Priority Order

1. **HIGH**: Profile setup with CV upload
2. **HIGH**: Job detail page with apply button
3. **MEDIUM**: Applications tracking
4. **MEDIUM**: Saved jobs feature
5. **LOW**: Video CV upload
6. **LOW**: Advanced filters

## Next Steps

Run the following command to start implementation:
```bash
# This will create all necessary files
./implement-features.sh
```

Or manually create each feature following this guide.
