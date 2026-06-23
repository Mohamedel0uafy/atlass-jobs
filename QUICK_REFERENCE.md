# Atlass-jobs Quick Reference

## 🚀 Start Commands

```bash
# Frontend (Already Running)
cd frontend && npm run dev
# → http://localhost:5174/

# Backend (Docker)
cd backend && ./vendor/bin/sail up -d
# → http://localhost/api/v1

# Backend (Local)
cd backend && php artisan serve
# → http://localhost:8000/api/v1
```

## 🔑 Default Credentials

| Role       | Email                      | Password      |
|------------|----------------------------|---------------|
| Admin      | admin@atlass-jobs.ma       | Admin@123     |
| Staff      | staff1@atlass-jobs.ma      | Staff@123     |
| Candidate  | candidate1@example.com     | Candidate@123 |
| Enterprise | enterprise1@example.com    | Enterprise@123|

## 📂 Key Files

### Backend
```
backend/
├── app/Models/User.php              # User model with RBAC
├── app/Http/Controllers/Auth/       # Authentication
├── routes/api.php                   # API routes
├── database/seeders/                # Demo data
└── .env                             # Configuration
```

### Frontend
```
frontend/
├── src/App.jsx                      # Main app & routing
├── src/store/authStore.js           # Auth state
├── src/api/axios.js                 # API client
├── src/pages/public/Landing.jsx     # Home page
└── .env                             # Configuration
```

## 🎨 Design Tokens

```css
/* Colors */
--navy: #0D2B55
--blue-primary: #1565C0
--teal: #26A69A
--teal-light: #00ACC1
--bg: #EDF2F7
--success: #2E7D32
--error: #C62828
--warning: #E65100

/* Fonts */
font-display: Montserrat ExtraBold 800
font-body: Inter Regular 400/Medium 500/SemiBold 600
```

## 🛣️ Routes

### Frontend Routes
```
/                    → Landing page
/jobs                → Job listings
/jobs/:id            → Job detail
/login               → Login
/register            → Register
/dashboard           → Candidate dashboard
/profile/setup       → Profile setup
/applications        → My applications
/enterprise/dashboard → Enterprise dashboard
/staff/dashboard     → Staff dashboard
/admin               → Admin dashboard
```

### API Routes
```
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
GET    /api/v1/auth/me

GET    /api/v1/jobs
GET    /api/v1/jobs/{id}

GET    /api/v1/candidate/profile
POST   /api/v1/candidate/profile
POST   /api/v1/candidate/apply/{jobId}
GET    /api/v1/candidate/applications
```

## 🗄️ MongoDB Collections

```
users           → All users (role field)
profiles        → Candidate profiles
companies       → Enterprise profiles
job_offers      → Job postings
applications    → Job applications
cv_files        → CV metadata
video_cvs       → Video CV metadata
categories      → Job categories
interviews      → Interview schedules
messages        → In-app messages
notifications   → Notifications
flags           → Moderation flags
activity_logs   → Audit logs
```

## 🔧 Useful Commands

### Backend
```bash
# Seed database
./vendor/bin/sail artisan db:seed

# Clear cache
./vendor/bin/sail artisan cache:clear

# Run tests
./vendor/bin/sail artisan test

# Generate API docs
./vendor/bin/sail artisan scribe:generate

# View logs
./vendor/bin/sail logs -f
```

### Frontend
```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Run tests
npm run test

# Preview build
npm run preview
```

## 🐳 Docker Services

```bash
# Start all services
./vendor/bin/sail up -d

# Stop all services
./vendor/bin/sail down

# View logs
./vendor/bin/sail logs

# Access MongoDB shell
./vendor/bin/sail mongo

# Access Redis CLI
./vendor/bin/sail redis
```

## 📦 Tech Stack

**Backend:**
- Laravel 11 (PHP 8.3)
- MongoDB (mongodb/laravel-mongodb)
- Laravel Sanctum (Auth)
- Pusher (Real-time)
- Redis (Cache/Queue)
- ClamAV (Virus scan)

**Frontend:**
- React 18
- Vite 5
- TailwindCSS 3
- React Router 6
- Zustand (State)
- React Query (Server state)
- Axios (HTTP)

## 🔐 Security Checklist

- [x] Laravel Sanctum authentication
- [x] Password hashing (bcrypt)
- [x] RBAC middleware
- [x] Account lockout
- [x] Security headers
- [x] 2FA for admin
- [x] CSRF protection
- [x] Input validation
- [x] Rate limiting
- [ ] File upload validation
- [ ] Virus scanning
- [ ] XSS prevention
- [ ] SQL injection prevention

## 📊 Project Status

```
✅ Foundation Complete (40%)
⏳ Core Features (30%)
⏳ Advanced Features (20%)
⏳ Testing & Polish (10%)
```

## 🆘 Troubleshooting

**Port in use:**
```bash
lsof -ti:5174 | xargs kill -9
```

**MongoDB not connecting:**
```bash
./vendor/bin/sail up mongodb
```

**Frontend not loading:**
```bash
cd frontend
rm -rf node_modules
npm install
```

**Backend errors:**
```bash
./vendor/bin/sail artisan cache:clear
./vendor/bin/sail artisan config:clear
```

## 📞 Quick Links

- Frontend: http://localhost:5174/
- Backend API: http://localhost/api/v1
- Mailpit: http://localhost:8025
- MongoDB: mongodb://localhost:27017

---

**Atlass-jobs** | Global Career Opportunities | Souss-Massa, Morocco
