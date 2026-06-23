# Atlass-jobs Setup Guide

## ✅ Current Status

**Frontend**: Running on http://localhost:5174/
**Backend**: Ready to start

## Quick Start

### 1. Frontend (Already Running)
The React frontend is currently running on port 5174.

To stop it:
```bash
# Press Ctrl+C in the terminal running the dev server
```

To start it again:
```bash
cd frontend
npm run dev
```

### 2. Backend Setup

#### Option A: Using Laravel Sail (Docker - Recommended)

```bash
cd backend

# Copy environment file
cp .env.example .env

# Start Docker containers (MongoDB, Redis, Mailpit, ClamAV)
./vendor/bin/sail up -d

# Generate application key
./vendor/bin/sail artisan key:generate

# Run database seeder
./vendor/bin/sail artisan db:seed

# The API will be available at http://localhost/api/v1
```

#### Option B: Local PHP (Requires MongoDB extension)

```bash
cd backend

# Copy environment file
cp .env.example .env

# Update .env with your local MongoDB connection:
# MONGODB_URI=mongodb://localhost:27017
# MONGODB_DATABASE=atlass_jobs

# Generate key
php artisan key:generate

# Run seeder
php artisan db:seed

# Start server
php artisan serve
```

### 3. Access the Application

**Frontend**: http://localhost:5174/
**Backend API**: http://localhost/api/v1 (Sail) or http://localhost:8000/api/v1 (local)
**Mailpit** (Email testing): http://localhost:8025

### 4. Default Login Credentials

After running the seeder, you can login with:

**Admin:**
- Email: admin@atlass-jobs.ma
- Password: Admin@123

**Staff:**
- Email: staff1@atlass-jobs.ma
- Password: Staff@123

**Candidate:**
- Email: candidate1@example.com
- Password: Candidate@123

**Enterprise:**
- Email: enterprise1@example.com
- Password: Enterprise@123

## Project Structure

```
atlass-jobs/
├── backend/          # Laravel 11 + MongoDB API
│   ├── app/
│   ├── routes/
│   ├── database/
│   └── docker-compose.yml
│
├── frontend/         # React 18 + Vite
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── api/
│   │   └── store/
│   └── package.json
│
└── README.md
```

## Features Implemented

### Backend ✅
- MongoDB integration with 12 collections
- User authentication (Laravel Sanctum)
- Role-based access control (4 roles)
- Security middleware (RBAC, 2FA, Security Headers)
- Core API endpoints (Auth, Jobs, Applications)
- Database seeder with demo data

### Frontend ✅
- Landing page with hero section
- Login/Register pages
- Protected routes for all 4 roles
- Dashboard placeholders
- TailwindCSS with brand design system
- Zustand state management
- Axios API client

## Next Steps

1. **Connect Frontend to Backend**
   - Update `frontend/.env` with correct API URL
   - Test login/register flow

2. **Complete Backend Controllers**
   - File upload (CV, Video, Photos)
   - Staff moderation queues
   - Admin management panels
   - Enterprise job posting

3. **Complete Frontend Pages**
   - Job listing with filters
   - Job detail with apply form
   - Profile setup form
   - Applications management
   - Staff moderation UI
   - Admin dashboard with charts

4. **Real-time Features**
   - Configure Pusher/Soketi
   - Implement Laravel Broadcasting
   - Add notification system

5. **Testing**
   - PHPUnit tests for backend
   - Vitest tests for frontend

## Troubleshooting

### Port Already in Use
If port 5173 or 5174 is in use:
```bash
# Kill the process using the port
lsof -ti:5173 | xargs kill -9
```

### MongoDB Connection Issues
Make sure MongoDB is running:
```bash
# With Sail
./vendor/bin/sail up mongodb

# Local MongoDB
sudo systemctl start mongodb
```

### Package Installation Issues
```bash
# Backend
cd backend
composer install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## Development Commands

### Backend
```bash
# Run tests
./vendor/bin/sail artisan test

# Clear cache
./vendor/bin/sail artisan cache:clear

# Run migrations
./vendor/bin/sail artisan migrate

# Generate API docs
./vendor/bin/sail artisan scribe:generate
```

### Frontend
```bash
# Run tests
npm run test

# Build for production
npm run build

# Preview production build
npm run preview
```

## Support

For issues or questions, refer to:
- Laravel Documentation: https://laravel.com/docs/11.x
- React Documentation: https://react.dev
- MongoDB Laravel: https://www.mongodb.com/docs/drivers/php/laravel-mongodb/

---

**Atlass-jobs** - Global Career Opportunities, Souss-Massa, Morocco
