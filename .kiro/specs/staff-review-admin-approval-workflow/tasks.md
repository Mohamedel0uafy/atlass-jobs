# Implementation Tasks

## Task 1: Database Migrations
**Status:** pending
**Description:** Create database migrations for new tables and modify existing tables to support the staff review and admin approval workflow.

### Subtasks:
- Create migration for `cv_submissions` table
- Create migration for `selection_records` table  
- Create migration for `activity_logs` table (if not exists)
- Create migration to add workflow columns to `applications` table
- Create migration to add tracking columns to `interviews` table

**Files to create/modify:**
- `backend/database/migrations/YYYY_MM_DD_create_cv_submissions_table.php`
- `backend/database/migrations/YYYY_MM_DD_create_selection_records_table.php`
- `backend/database/migrations/YYYY_MM_DD_create_activity_logs_table.php`
- `backend/database/migrations/YYYY_MM_DD_add_workflow_to_applications_table.php`
- `backend/database/migrations/YYYY_MM_DD_add_tracking_to_interviews_table.php`

---

## Task 2: Backend Models
**Status:** pending
**Description:** Create Eloquent models for new database tables with relationships.

### Subtasks:
- Create `CvSubmission` model with relationships
- Create `SelectionRecord` model with relationships
- Create `ActivityLog` model with relationships
- Update `Application` model with new fields and relationships
- Update `Interview` model with new fields

**Files to create/modify:**
- `backend/app/Models/CvSubmission.php`
- `backend/app/Models/SelectionRecord.php`
- `backend/app/Models/ActivityLog.php`
- `backend/app/Models/Application.php`
- `backend/app/Models/Interview.php`

---

## Task 3: Backend Services
**Status:** pending
**Description:** Create service classes for business logic.

### Subtasks:
- Create `ActivityLogService` for audit logging
- Create `NotificationService` for status notifications
- Create `FileService` for CV file handling

**Files to create:**
- `backend/app/Services/ActivityLogService.php`
- `backend/app/Services/NotificationService.php`
- `backend/app/Services/FileService.php`

---

## Task 4: Staff API Endpoints
**Status:** pending
**Description:** Create API endpoints for staff review functionality.

### Subtasks:
- Create `StaffController` with methods:
  - `getRequests()` - Get pending requests
  - `approveRequest($id)` - Approve and forward to admin
  - `deleteRequest($id)` - Delete inappropriate request
- Add staff routes to `routes/api.php`
- Apply `CheckRole:staff` middleware

**Files to create/modify:**
- `backend/app/Http/Controllers/Staff/StaffController.php`
- `backend/routes/api.php`

---

## Task 5: Admin API Endpoints
**Status:** pending
**Description:** Create API endpoints for admin approval and management functionality.

### Subtasks:
- Create `AdminController` with methods:
  - `dashboard()` - Get dashboard statistics
  - `getCandidateRequests()` - Get candidate requests
  - `getCompanyRequests()` - Get company requests
  - `approveRequest($id)` - Approve request
  - `deleteRequest($id)` - Delete request
  - `getProfile()` - Get admin profile with CVs and selections
- Create `AdminInterviewController` with:
  - `update($id)` - Modify interview date
- Create `AdminJobOfferController` with:
  - `index()` - List job offers
  - `show($id)` - Show job offer details
  - `destroy($id)` - Delete job offer
- Create `CVController` with:
  - `download($id)` - Download CV file
  - `view($id)` - View CV content
- Add admin routes to `routes/api.php`
- Apply `CheckRole:admin` middleware

**Files to create/modify:**
- `backend/app/Http/Controllers/Admin/AdminController.php`
- `backend/app/Http/Controllers/Admin/AdminInterviewController.php`
- `backend/app/Http/Controllers/Admin/AdminJobOfferController.php`
- `backend/app/Http/Controllers/Admin/CVController.php`
- `backend/routes/api.php`

---

## Task 6: Logout Endpoint
**Status:** pending
**Description:** Add logout endpoint to invalidate authentication tokens.

### Subtasks:
- Add `logout()` method to `AuthController`
- Add logout route to `routes/api.php`

**Files to modify:**
- `backend/app/Http/Controllers/Auth/AuthController.php`
- `backend/routes/api.php`

---

## Task 7: Data Seeders
**Status:** pending
**Description:** Create seeders for test data including candidates, job offers, applications, and interviews.

### Subtasks:
- Create `JobOfferSeeder` - 15 job offers with varied data
- Create `ApplicationSeeder` - 25 applications with different statuses
- Create `CvSubmissionSeeder` - CV submission records
- Create `InterviewSeeder` - 10 interview records
- Create `SelectionRecordSeeder` - Sample selection records
- Update `DatabaseSeeder` to call new seeders

**Files to create/modify:**
- `backend/database/seeders/JobOfferSeeder.php`
- `backend/database/seeders/ApplicationSeeder.php`
- `backend/database/seeders/CvSubmissionSeeder.php`
- `backend/database/seeders/InterviewSeeder.php`
- `backend/database/seeders/SelectionRecordSeeder.php`
- `backend/database/seeders/DatabaseSeeder.php`

---

## Task 8: Frontend - Admin Dashboard
**Status:** pending
**Description:** Create admin dashboard with navigation and statistics.

### Subtasks:
- Create `AdminNavbar` component with Dashboard/Candidates/Companies links and logout button
- Create `AdminDashboard` page with statistics cards
- Create `LogoutButton` component
- Add admin routes to React Router

**Files to create/modify:**
- `frontend/src/components/admin/AdminNavbar.jsx`
- `frontend/src/pages/admin/AdminDashboard.jsx`
- `frontend/src/components/shared/LogoutButton.jsx`
- `frontend/src/App.jsx`

---

## Task 9: Frontend - Admin Candidate Requests
**Status:** pending
**Description:** Create candidate requests management page.

### Subtasks:
- Create `CandidateRequests` page
- Create `RequestCard` component with approve/delete actions
- Create `InterviewDateModal` component for date modification
- Create `CVViewer` component for viewing CVs

**Files to create:**
- `frontend/src/pages/admin/CandidateRequests.jsx`
- `frontend/src/components/admin/RequestCard.jsx`
- `frontend/src/components/admin/InterviewDateModal.jsx`
- `frontend/src/components/admin/CVViewer.jsx`

---

## Task 10: Frontend - Admin Company Requests
**Status:** pending
**Description:** Create company requests management page.

### Subtasks:
- Create `CompanyRequests` page
- Reuse `RequestCard` component with company-specific data

**Files to create:**
- `frontend/src/pages/admin/CompanyRequests.jsx`

---

## Task 11: Frontend - Admin Profile Page
**Status:** pending
**Description:** Create admin profile page showing CV submissions and selections.

### Subtasks:
- Create `AdminProfile` page with tabs
- Create `CVSubmissionList` component
- Create `SelectionList` component for candidates and companies
- Implement CV download functionality

**Files to create:**
- `frontend/src/pages/admin/AdminProfile.jsx`
- `frontend/src/components/admin/CVSubmissionList.jsx`
- `frontend/src/components/admin/SelectionList.jsx`

---

## Task 12: Frontend - Admin Job Offer Management
**Status:** pending
**Description:** Create job offer management page for admins (no apply button, show delete and details).

### Subtasks:
- Create `JobOfferManagement` page
- Create `JobOfferCard` component with delete and show details buttons
- Create `JobOfferDetailsModal` component

**Files to create:**
- `frontend/src/pages/admin/JobOfferManagement.jsx`
- `frontend/src/components/admin/JobOfferCard.jsx`
- `frontend/src/components/admin/JobOfferDetailsModal.jsx`

---

## Task 13: Frontend - Staff Review Interface
**Status:** pending
**Description:** Create staff review interface for content moderation.

### Subtasks:
- Create `StaffNavbar` component
- Create `StaffDashboard` page
- Create `ReviewQueue` page
- Create `RequestReviewCard` component with approve/delete actions
- Create `CategorySelector` component

**Files to create:**
- `frontend/src/components/staff/StaffNavbar.jsx`
- `frontend/src/pages/staff/StaffDashboard.jsx`
- `frontend/src/pages/staff/ReviewQueue.jsx`
- `frontend/src/components/staff/RequestReviewCard.jsx`
- `frontend/src/components/staff/CategorySelector.jsx`

---

## Task 14: Frontend - API Services
**Status:** pending
**Description:** Create API service modules for frontend-backend communication.

### Subtasks:
- Create `adminService.js` with all admin API calls
- Create `staffService.js` with all staff API calls
- Update `authService.js` with logout functionality

**Files to create/modify:**
- `frontend/src/services/adminService.js`
- `frontend/src/services/staffService.js`
- `frontend/src/services/authService.js`

---

## Task 15: Frontend - Shared Components
**Status:** pending
**Description:** Create reusable shared components.

### Subtasks:
- Create `ConfirmDialog` component for delete confirmations
- Create `LoadingSpinner` component
- Create `ErrorMessage` component

**Files to create:**
- `frontend/src/components/shared/ConfirmDialog.jsx`
- `frontend/src/components/shared/LoadingSpinner.jsx`
- `frontend/src/components/shared/ErrorMessage.jsx`

---

## Task 16: Integration Testing
**Status:** pending
**Description:** Test the complete workflow end-to-end.

### Subtasks:
- Test staff review workflow
- Test admin approval workflow
- Test interview date modification
- Test CV viewing and downloading
- Test job offer management
- Test admin profile page
- Test logout functionality
- Test role-based access control

---

## Task 17: Documentation
**Status:** pending
**Description:** Update project documentation.

### Subtasks:
- Update README with new features
- Document API endpoints
- Document admin and staff workflows
- Update setup guide

**Files to modify:**
- `README.md`
- `SETUP_GUIDE.md`
