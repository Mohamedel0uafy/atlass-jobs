# Atlass-jobs — Full-Stack Job Platform

**Global Career Opportunities — Souss-Massa, Morocco**

A professional job matching platform connecting job seekers with companies, moderated by staff and managed by admins.

## Tech Stack

### Frontend
- React 18 + Vite
- TailwindCSS v3
- React Router v6
- Zustand (global state) + React Query (server state)
- React Hook Form + Zod
- react-pdf (PDF viewer)
- Laravel Echo + Pusher (real-time)
- Axios + react-hot-toast

### Backend
- Laravel 11 (PHP 8.3)
- MongoDB (mongodb/laravel-mongodb)
- Laravel Sanctum (SPA auth)
- Laravel Broadcasting + Pusher
- Laravel Queues (Redis)
- Laravel Mail + Mailgun
- ClamAV (virus scanning)

## ✅ FIXED! Now Using SQLite (No MongoDB Needed!)

**Your login and registration now work WITHOUT any external database!**

The system has been converted to use **SQLite** - a file-based database that requires zero installation or configuration.

### 🎯 Test It Now

1. **Start Backend:**
   ```bash
   cd backend
   php artisan serve --host=localhost --port=8001
   ```

2. **Start Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Login:**
   - Go to: http://localhost:5174/login
   - Email: `candidate1@example.com`
   - Password: `Candidate@123`
   - Click "Sign In"
   - **Should redirect to dashboard!** ✅

### 📖 What Changed?

See [SQLITE_CONVERSION_COMPLETE.md](SQLITE_CONVERSION_COMPLETE.md) for full details.

**Benefits:**
- ✅ No MongoDB installation needed
- ✅ No configuration required
- ✅ Works immediately out of the box
- ✅ Perfect for development
- ✅ Database is just a file: `backend/database/database.sqlite`

---

## Quick Start

### Prerequisites
- Docker & Docker Compose (or MongoDB installed locally)
- Node.js 18+
- Composer

### Installation

1. **Clone and setup backend:**
```bash
cd backend
cp .env.example .env
composer install
./vendor/bin/sail up -d
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan db:seed
```

2. **Setup frontend:**
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

3. **Access the application:**
- Frontend: http://localhost:5173
- Backend API: http://localhost/api/v1
- API Docs: http://localhost/docs

### Default Credentials

**Admin:**
- Email: admin@atlass-jobs.ma
- Password: Admin@123

**Staff:**
- Email: staff1@atlass-jobs.ma
- Password: Staff@123

**Candidate:**
- Email: candidate@example.com
- Password: Candidate@123

**Enterprise:**
- Email: enterprise@example.com
- Password: Enterprise@123

## Project Structure

```
atlass-jobs/
├── backend/          # Laravel 11 API
│   ├── app/
│   ├── config/
│   ├── database/
│   ├── routes/
│   └── tests/
├── frontend/         # React 18 + Vite
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   └── hooks/
│   └── public/
└── README.md
```

## Features

### User Roles
- **Candidate**: Browse jobs, apply, upload CV/Video CV
- **Enterprise**: Post jobs, review applications
- **Staff**: Moderate CVs, videos, photos
- **Admin**: Full system control, interview scheduling

### Security Features
- Laravel Sanctum SPA authentication
- TOTP 2FA for admins
- Rate limiting on all endpoints
- File upload validation & virus scanning
- RBAC with Laravel Policies
- Encrypted sensitive data
- Security headers (CSP, HSTS, etc.)

### Real-time Features
- Live notifications
- Application status updates
- Message system

## Development

### Run tests:
```bash
# Backend
./vendor/bin/sail artisan test

# Frontend
cd frontend && npm run test
```

### Generate API docs:
```bash
./vendor/bin/sail artisan scribe:generate
```

### Queue worker:
```bash
./vendor/bin/sail artisan queue:work
```

### Scheduler (cron):
```bash
./vendor/bin/sail artisan schedule:work
```

## Environment Variables

See `.env.example` files in both backend and frontend directories.

Key variables:
- `MONGODB_URI`: MongoDB connection string
- `PUSHER_*`: Real-time broadcasting credentials
- `MAIL_*`: Email service configuration
- `AWS_*`: S3 storage credentials
- `CLAMAV_*`: Virus scanning service

## License

Proprietary - Atlass-jobs © 2022

## Support

For issues and questions, contact: support@atlass-jobs.ma
