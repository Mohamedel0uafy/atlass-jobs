# Design Document

## System Architecture

### Technology Stack
- **Backend**: Laravel 11 (PHP 8.2+)
- **Frontend**: React 18 with React Router
- **Database**: SQLite
- **Authentication**: Token-based (Laravel Sanctum)
- **File Storage**: Laravel Storage (local filesystem)

### Architecture Pattern
- **Backend**: MVC with Repository pattern
- **Frontend**: Component-based architecture with centralized state management
- **API**: RESTful API with JSON responses

## Database Design

### New Tables

#### 1. cv_submissions
Stores CV submissions sent to administrators for review.

```sql
CREATE TABLE cv_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    admin_id INTEGER NOT NULL,
    candidate_id INTEGER NOT NULL,
    application_id INTEGER,
    file_path VARCHAR(255) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_size INTEGER,
    mime_type VARCHAR(100),
    status VARCHAR(50) DEFAULT 'pending',
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (candidate_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE SET NULL
);
```

#### 2. selection_records
Tracks admin approval decisions for candidates and companies.

```sql
CREATE TABLE selection_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    admin_id INTEGER NOT NULL,
    entity_id INTEGER NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    request_id INTEGER,
    category_id INTEGER,
    selection_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (request_id) REFERENCES applications(id) ON DELETE SET NULL,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);
```

#### 3. activity_logs (if not exists)
Comprehensive audit trail for all workflow actions.

```sql
CREATE TABLE activity_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id INTEGER,
    old_value TEXT,
    new_value TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Modified Tables

#### applications
Add workflow status and staff assignment fields.

```sql
ALTER TABLE applications ADD COLUMN status VARCHAR(50) DEFAULT 'pending_staff_review';
ALTER TABLE applications ADD COLUMN staff_id INTEGER;
ALTER TABLE applications ADD COLUMN staff_approved_at TIMESTAMP NULL;
ALTER TABLE applications ADD COLUMN admin_approved_at TIMESTAMP NULL;
ALTER TABLE applications ADD COLUMN category_id INTEGER;
ALTER TABLE applications ADD COLUMN rejection_reason TEXT;
```

#### interviews
Ensure interview modification tracking.

```sql
ALTER TABLE interviews ADD COLUMN modified_by INTEGER;
ALTER TABLE interviews ADD COLUMN modified_at TIMESTAMP NULL;
ALTER TABLE interviews ADD COLUMN original_date TIMESTAMP NULL;
```

## API Design

### Authentication Endpoints
All endpoints require authentication via Bearer token.

### Staff Endpoints

#### GET /api/staff/requests
Get all requests pending staff review.

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "candidate": {
        "id": 5,
        "name": "John Doe",
        "email": "john@example.com"
      },
      "job_offer": {
        "id": 10,
        "title": "Software Engineer"
      },
      "cv_file": "/storage/cvs/john_doe_cv.pdf",
      "submitted_at": "2026-05-20T10:30:00Z",
      "status": "pending_staff_review"
    }
  ],
  "meta": {
    "total": 15,
    "pending": 15
  }
}
```

#### POST /api/staff/requests/{id}/approve
Approve a request and forward to admin.

**Request:**
```json
{
  "category_id": 3
}
```

**Response:**
```json
{
  "message": "Request approved and forwarded to admin",
  "data": {
    "id": 1,
    "status": "staff_approved",
    "category_id": 3
  }
}
```

#### DELETE /api/staff/requests/{id}
Delete inappropriate request.

**Request:**
```json
{
  "reason": "Inappropriate content detected"
}
```

**Response:**
```json
{
  "message": "Request deleted successfully"
}
```

### Admin Endpoints

#### GET /api/admin/dashboard
Get dashboard statistics.

**Response:**
```json
{
  "data": {
    "pending_candidates": 12,
    "pending_companies": 5,
    "total_approved_today": 8,
    "recent_activity": []
  }
}
```

#### GET /api/admin/requests/candidates
Get candidate requests pending admin approval.

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "candidate": {
        "id": 5,
        "name": "John Doe"
      },
      "category": {
        "id": 3,
        "name": "Technology"
      },
      "staff_approved_at": "2026-05-21T14:20:00Z",
      "status": "staff_approved"
    }
  ]
}
```

#### GET /api/admin/requests/companies
Get company requests pending admin approval.

**Response:**
```json
{
  "data": [
    {
      "id": 10,
      "company": {
        "id": 15,
        "name": "Tech Corp"
      },
      "category": {
        "id": 3,
        "name": "Technology"
      },
      "status": "staff_approved"
    }
  ]
}
```

#### POST /api/admin/requests/{id}/approve
Approve a request.

**Response:**
```json
{
  "message": "Request approved successfully",
  "data": {
    "id": 1,
    "status": "admin_approved"
  }
}
```

#### DELETE /api/admin/requests/{id}
Delete a request.

**Request:**
```json
{
  "reason": "Does not meet requirements"
}
```

#### PUT /api/admin/interviews/{id}
Modify interview date.

**Request:**
```json
{
  "interview_date": "2026-06-15T10:00:00Z",
  "location": "Office Building A"
}
```

**Response:**
```json
{
  "message": "Interview date updated successfully",
  "data": {
    "id": 5,
    "interview_date": "2026-06-15T10:00:00Z",
    "original_date": "2026-06-10T10:00:00Z"
  }
}
```

#### GET /api/admin/profile
Get admin profile with CV submissions and selections.

**Response:**
```json
{
  "data": {
    "admin": {
      "id": 1,
      "name": "Admin User",
      "email": "admin@atlass-jobs.ma"
    },
    "cv_submissions": {
      "total": 45,
      "data": [
        {
          "id": 1,
          "candidate": {
            "id": 5,
            "name": "John Doe"
          },
          "file_name": "john_doe_cv.pdf",
          "submitted_at": "2026-05-20T10:30:00Z",
          "status": "reviewed"
        }
      ]
    },
    "selected_candidates": {
      "total": 30,
      "data": []
    },
    "selected_companies": {
      "total": 12,
      "data": []
    }
  }
}
```

#### GET /api/admin/cvs/{id}/download
Download a CV file.

**Response:** Binary file download

#### GET /api/admin/job-offers
Get all job offers with admin actions.

**Response:**
```json
{
  "data": [
    {
      "id": 10,
      "title": "Software Engineer",
      "company": {
        "id": 15,
        "name": "Tech Corp"
      },
      "category": {
        "id": 3,
        "name": "Technology"
      },
      "salary": "$80,000 - $120,000",
      "location": "New York"
    }
  ]
}
```

#### DELETE /api/admin/job-offers/{id}
Delete a job offer.

**Response:**
```json
{
  "message": "Job offer deleted successfully"
}
```

#### POST /api/auth/logout
Logout and invalidate token.

**Response:**
```json
{
  "message": "Logged out successfully"
}
```

## Frontend Design

### Component Structure

```
src/
├── pages/
│   ├── admin/
│   │   ├── AdminDashboard.jsx
│   │   ├── CandidateRequests.jsx
│   │   ├── CompanyRequests.jsx
│   │   ├── AdminProfile.jsx
│   │   └── JobOfferManagement.jsx
│   └── staff/
│       ├── StaffDashboard.jsx
│       └── ReviewQueue.jsx
├── components/
│   ├── admin/
│   │   ├── AdminNavbar.jsx
│   │   ├── RequestCard.jsx
│   │   ├── InterviewDateModal.jsx
│   │   ├── CVViewer.jsx
│   │   └── SelectionList.jsx
│   ├── staff/
│   │   ├── StaffNavbar.jsx
│   │   ├── RequestReviewCard.jsx
│   │   └── CategorySelector.jsx
│   └── shared/
│       ├── LogoutButton.jsx
│       └── ConfirmDialog.jsx
└── services/
    ├── adminService.js
    ├── staffService.js
    └── authService.js
```

### Key Components

#### AdminNavbar.jsx
```jsx
- Dashboard link
- Candidate Requests link (with badge count)
- Company Requests link (with badge count)
- Profile dropdown
- Logout button
```

#### AdminDashboard.jsx
```jsx
- Summary statistics cards
- Recent activity feed
- Quick actions
```

#### CandidateRequests.jsx
```jsx
- Filterable list of candidate requests
- Approve/Delete actions
- View CV button
- Modify interview date button
- Category filter
```

#### AdminProfile.jsx
```jsx
- Admin info section
- CV Submissions tab
  - List of all CVs with view/download
- Selected Candidates tab
  - List of approved candidates
- Selected Companies tab
  - List of approved companies
```

#### StaffDashboard.jsx
```jsx
- Review queue with filters
- Request cards with approve/delete actions
- Category selector for approval
```

### Routing

```javascript
// Admin routes
/admin/dashboard
/admin/candidates
/admin/companies
/admin/profile
/admin/job-offers

// Staff routes
/staff/dashboard
/staff/review-queue

// Auth routes
/login
/logout
```

## Backend Implementation

### Controllers

#### AdminController.php
```php
- dashboard()
- getCandidateRequests()
- getCompanyRequests()
- approveRequest($id)
- deleteRequest($id)
- getProfile()
- getJobOffers()
- deleteJobOffer($id)
```

#### StaffController.php
```php
- getRequests()
- approveRequest($id)
- deleteRequest($id)
```

#### InterviewController.php
```php
- update($id)
```

#### CVController.php
```php
- download($id)
- view($id)
```

### Middleware

#### CheckRole.php
```php
// Already exists, ensure it handles 'admin' and 'staff' roles
```

### Models

#### CvSubmission.php
```php
class CvSubmission extends Model
{
    protected $fillable = [
        'admin_id', 'candidate_id', 'application_id',
        'file_path', 'file_name', 'file_size', 'mime_type',
        'status', 'submitted_at', 'reviewed_at'
    ];

    public function admin() {
        return $this->belongsTo(User::class, 'admin_id');
    }

    public function candidate() {
        return $this->belongsTo(User::class, 'candidate_id');
    }

    public function application() {
        return $this->belongsTo(Application::class);
    }
}
```

#### SelectionRecord.php
```php
class SelectionRecord extends Model
{
    protected $fillable = [
        'admin_id', 'entity_id', 'entity_type',
        'request_id', 'category_id', 'selection_date', 'notes'
    ];

    public function admin() {
        return $this->belongsTo(User::class, 'admin_id');
    }

    public function category() {
        return $this->belongsTo(Category::class);
    }
}
```

#### ActivityLog.php (if not exists)
```php
class ActivityLog extends Model
{
    protected $fillable = [
        'user_id', 'action', 'entity_type', 'entity_id',
        'old_value', 'new_value', 'ip_address', 'user_agent'
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }
}
```

### Services

#### ActivityLogService.php
```php
class ActivityLogService
{
    public function log($action, $entityType = null, $entityId = null, $oldValue = null, $newValue = null)
    {
        ActivityLog::create([
            'user_id' => auth()->id(),
            'action' => $action,
            'entity_type' => $entityType,
            'entity_id' => $entityId,
            'old_value' => $oldValue,
            'new_value' => $newValue,
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent()
        ]);
    }
}
```

#### NotificationService.php
```php
class NotificationService
{
    public function notifyStatusChange($userId, $status, $requestId)
    {
        // Send notification via existing notification system
    }
}
```

## Security Considerations

1. **Authorization**: All admin/staff endpoints protected by role middleware
2. **File Upload**: Validate file types (PDF, DOC, DOCX only), max size 5MB
3. **File Download**: Verify user has permission to access CV
4. **SQL Injection**: Use Eloquent ORM with parameter binding
5. **XSS**: Sanitize all user inputs, use React's built-in XSS protection
6. **CSRF**: Laravel CSRF protection for state-changing operations
7. **Rate Limiting**: Apply rate limits to API endpoints

## Data Seeding

### Seeders to Create

#### ApplicationSeeder.php
```php
- Create 25 applications with varied statuses
- Link to existing candidates and job offers
- Assign categories
```

#### CvSubmissionSeeder.php
```php
- Create CV submission records for applications
- Link to admin users
```

#### InterviewSeeder.php
```php
- Create 10 interview records
- Mix of past and future dates
```

#### JobOfferSeeder.php
```php
- Create 15 job offers
- Varied categories, salaries, locations
```

## Implementation Order

1. **Database Layer**
   - Create migrations for new tables
   - Modify existing tables
   - Create models

2. **Backend API**
   - Create controllers
   - Define routes with middleware
   - Implement services (logging, notifications)

3. **Data Seeding**
   - Create seeders
   - Run seeders to populate test data

4. **Frontend Components**
   - Create admin components
   - Create staff components
   - Implement routing

5. **Integration**
   - Connect frontend to API
   - Test workflows end-to-end

6. **Testing & Refinement**
   - Test all user flows
   - Fix bugs
   - Optimize performance
