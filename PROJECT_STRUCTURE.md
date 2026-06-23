# Atlass-jobs Project Structure

## Overview
Full-stack job platform with Laravel 11 + MongoDB backend and React 18 + Vite frontend.

## Directory Structure

```
atlass-jobs/
├── backend/                          # Laravel 11 API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── Auth/
│   │   │   │   │   └── AuthController.php
│   │   │   │   ├── Candidate/
│   │   │   │   │   ├── ProfileController.php
│   │   │   │   │   └── ApplicationController.php
│   │   │   │   └── JobOfferController.php
│   │   │   └── Middleware/
│   │   │       ├── CheckRole.php
│   │   │       ├── SecurityHeaders.php
│   │   │       └── Require2FA.php
│   │   ├── Models/
│   │   │   ├── User.php
│   │   │   ├── Profile.php
│   │   │   ├── Company.php
│   │   │   ├── JobOffer.php
│   │   │   ├── Application.php
│   │   │   ├── CvFile.php
│   │   │   ├── VideoCv.php
│   │   │   ├── Category.php
│   │   │   ├── Interview.php
│   │   │   ├── Message.php
│   │   │   ├── Notification.php
│   │   │   ├── Flag.php
│   │   │   └── ActivityLog.php
│   │   └── ...
│   ├── config/
│   │   └── database.php
│   ├── database/
│   │   └── seeders/
│   │       └── DatabaseSeeder.php
│   ├── routes/
│   │   └── api.php
│   ├── .env.example
│   └── docker-compose.yml
│
├── frontend/                         # React 18 + Vite
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js
│   │   │   ├── auth.js
│   │   │   └── jobs.js
│   │   ├── components/
│   │   │   └── ui/
│   │   │       ├── Navbar.jsx
│   │   │       └── JobCard.jsx
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   │   ├── Landing.jsx
│   │   │   │   ├── Jobs.jsx
│   │   │   │   ├── JobDetail.jsx
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── candidate/
│   │   │   │   ├── Dashboard.jsx
│   │   │   │   ├── ProfileSetup.jsx
│   │   │   │   └── Applications.jsx
│   │   │   ├── enterprise/
│   │   │   │   └── Dashboard.jsx
│   │   │   ├── staff/
│   │   │   │   └── Dashboard.jsx
│   │   │   └── admin/
│   │   │       └── Dashboard.jsx
│   │   ├── store/
│   │   │   └── authStore.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
│
└── README.md
```

## Completed Components

### Backend ✅
- [x] Laravel 11 installation
- [x] MongoDB integration (mongodb/laravel-mongodb)
- [x] Laravel Sanctum authentication
- [x] Security packages (ClamAV, Google2FA)
- [x] User model with RBAC (4 roles)
- [x] All MongoDB models (12 collections)
- [x] Middleware (CheckRole, SecurityHeaders, Require2FA)
- [x] Auth controllers
- [x] Candidate controllers (Profile, Application)
- [x] Job offer controller
- [x] API routes structure
- [x] Database seeder with demo data
- [x] Docker Compose with MongoDB, Redis, Mailpit, ClamAV
- [x] Environment configuration

### Frontend ✅
- [x] React 18 + Vite setup
- [x] TailwindCSS configuration with brand colors
- [x] React Router v6 routing
- [x] Zustand auth store
- [x] Axios API client with interceptors
- [x] React Query setup
- [x] Landing page with hero section
- [x] Navbar component
- [x] JobCard component
- [x] Login page
- [x] Register page
- [x] Dashboard placeholders (all 4 roles)
- [x] Protected route wrapper

## Next Steps to Complete

### Backend (Priority)
1. **File Upload Controllers**
   - CV upload endpoint with virus scanning
   - Video CV upload endpoint
   - Profile photo upload endpoint

2. **Staff Controllers**
   - CV moderation queue
   - Video moderation queue
   - Photo moderation queue
   - Flag management

3. **Admin Controllers**
   - Dashboard with KPIs
   - Candidate demands management
   - Enterprise demands management
   - Staff management CRUD
   - Category management
   - Interview scheduling

4. **Enterprise Controllers**
   - Job posting
   - Application review
   - Messaging

5. **Events & Listeners**
   - ApplicationSubmitted
   - InterviewScheduled
   - ApplicationApproved/Rejected
   - Email notifications

6. **Broadcasting**
   - Real-time notifications
   - Laravel Echo setup

7. **Policies**
   - ApplicationPolicy
   - JobOfferPolicy
   - UserPolicy

8. **Jobs (Queue)**
   - ScanUploadedFile
   - SendEmailJob
   - DeleteUserData

### Frontend (Priority)
1. **Complete Pages**
   - Jobs listing with filters
   - Job detail with apply form
   - Profile setup form
   - Applications list
   - Enterprise job management
   - Staff moderation queues
   - Admin dashboard with charts

2. **Components**
   - CVViewer (react-pdf)
   - VideoPlayer
   - BellDropdown (notifications)
   - StatusBadge
   - FileUploadZone
   - TagInput
   - ConfirmDialog
   - Modal

3. **API Integration**
   - Complete all API endpoints
   - Real-time with Laravel Echo
   - File upload with progress

4. **Forms**
   - Profile setup with validation
   - Job posting form
   - Application form

## Installation & Setup

### Backend
```bash
cd backend
composer install
cp .env.example .env
./vendor/bin/sail up -d
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate --seed
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Default Credentials (After Seeding)
- **Admin**: admin@atlass-jobs.ma / Admin@123
- **Staff**: staff1@atlass-jobs.ma / Staff@123
- **Candidate**: candidate1@example.com / Candidate@123
- **Enterprise**: enterprise1@example.com / Enterprise@123

## Tech Stack Summary
- **Backend**: Laravel 11, PHP 8.3, MongoDB, Redis, Sanctum
- **Frontend**: React 18, Vite, TailwindCSS, Zustand, React Query
- **Real-time**: Laravel Broadcasting + Pusher
- **Security**: ClamAV, Google2FA, Rate Limiting, RBAC
- **Dev**: Docker (Sail), Mailpit, PHPUnit, Vitest
