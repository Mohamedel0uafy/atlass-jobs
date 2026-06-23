# 🚀 Atlass-Jobs - Full-Stack Job Platform

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Laravel](https://img.shields.io/badge/Laravel-11-red.svg)
![React](https://img.shields.io/badge/React-18-blue.svg)
![Node](https://img.shields.io/badge/Node-18+-green.svg)

A professional job matching platform connecting job seekers with companies in the Souss-Massa region of Morocco. Features a two-stage moderation system with Staff and Admin roles.

## ✨ Features

### 🎯 Multi-Role System
- **Candidates**: Browse jobs, apply with CV/Video CV, track applications
- **Enterprises**: Post jobs, review applications, schedule interviews
- **Staff**: Moderate content (CVs, videos, photos), approve quality submissions
- **Admin**: Final approval, interview scheduling, platform management

### 🔒 Security
- Laravel Sanctum SPA authentication
- TOTP 2FA for admins
- Role-Based Access Control (RBAC)
- File validation & virus scanning
- HTTPS enforcement
- Security headers (CSP, HSTS, X-Frame-Options)

### 🎨 User Experience
- Responsive design (mobile, tablet, desktop)
- Dark mode support
- Real-time notifications
- Multi-language support (Arabic, French, English)
- PDF CV viewer
- Video CV upload

### ⚡ Technical Highlights
- RESTful API architecture
- SQLite for development, MongoDB ready for production
- Zustand + React Query for state management
- TailwindCSS for styling
- Docker support

## 🛠️ Tech Stack

### Backend
- **Framework**: Laravel 11 (PHP 8.3)
- **Database**: SQLite (dev) / MongoDB (prod)
- **Authentication**: Laravel Sanctum
- **Queue**: Redis
- **Broadcasting**: Pusher/Laravel Echo

### Frontend
- **Framework**: React 18 + Vite
- **Styling**: TailwindCSS v3
- **Routing**: React Router v6
- **State**: Zustand (global) + React Query (server)
- **Forms**: React Hook Form + Zod validation

## 📋 Prerequisites

- PHP 8.3+
- Composer 2.x
- Node.js 18+
- SQLite 3 (included in most systems)
- Optional: MongoDB 6.0+ for production

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/atlass-jobs.git
cd atlass-jobs
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
composer install

# Setup environment
cp .env.example .env
php artisan key:generate

# Run migrations and seed database
php artisan migrate:fresh --seed

# Start backend server
php artisan serve --host=localhost --port=8000
```

Backend will be available at: `http://localhost:8000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Start development server
npm run dev
```

Frontend will be available at: `http://localhost:5173`

## 🔑 Default Credentials

After seeding, use these accounts to test:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@atlass-jobs.ma | Admin@123 |
| Staff | staff1@atlass-jobs.ma | Staff@123 |
| Candidate | candidate1@example.com | Candidate@123 |
| Enterprise | enterprise1@example.com | Enterprise@123 |

## 📁 Project Structure

```
atlass-jobs/
├── backend/              # Laravel 11 API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   └── Middleware/
│   │   └── Models/
│   ├── config/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   └── routes/
├── frontend/             # React 18 + Vite
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   └── App.jsx
│   └── public/
├── uml_diagrams.puml     # UML diagrams (PlantUML)
├── rapport.tex           # LaTeX project report
└── README.md
```

## 🔄 Workflow

```
Candidate submits application
        ↓
Staff reviews content (CV, video, photo)
        ↓
Staff approves → Sends to Admin queue
        ↓
Admin reviews approved applications
        ↓
Admin approves & schedules interview
        ↓
Candidate receives notification
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
php artisan test
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 🐳 Docker Setup (Optional)

```bash
cd backend
docker-compose up -d
```

Services:
- Laravel app: `localhost:8000`
- MongoDB: `localhost:27017`
- Redis: `localhost:6379`
- Mailpit: `localhost:8025`

## 📚 API Documentation

API endpoints are organized by role:

### Public Endpoints
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/jobs` - List job offers
- `GET /api/v1/jobs/{id}` - Job details

### Candidate Endpoints
- `GET /api/v1/candidate/profile` - Get profile
- `PUT /api/v1/candidate/profile` - Update profile
- `POST /api/v1/candidate/applications` - Submit application
- `GET /api/v1/candidate/applications` - List my applications

### Staff Endpoints
- `GET /api/v1/staff/cv-queue` - Get pending CVs
- `POST /api/v1/staff/cv/{id}/approve` - Approve CV
- `DELETE /api/v1/staff/cv/{id}` - Reject CV

### Admin Endpoints
- `GET /api/v1/admin/dashboard` - Get statistics
- `GET /api/v1/admin/candidate-requests` - Get staff-approved applications
- `POST /api/v1/admin/candidate-requests/{id}/approve` - Approve application
- `POST /api/v1/admin/interviews` - Schedule interview

## 🔧 Configuration

### Backend (.env)
```env
APP_NAME=AtlassJobs
APP_ENV=local
APP_URL=http://localhost:8000

DB_CONNECTION=sqlite
# Or for MongoDB:
# DB_CONNECTION=mongodb

SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000/api/v1
VITE_APP_NAME=Atlass-jobs
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- Laravel community
- React community
- TailwindCSS team
- All contributors

## 📧 Contact

Project Link: [https://github.com/yourusername/atlass-jobs](https://github.com/yourusername/atlass-jobs)

## 🗺️ Roadmap

- [ ] Real-time messaging between candidates and enterprises
- [ ] Advanced search with filters
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] AI-powered CV matching
- [ ] Video interview integration
- [ ] Analytics dashboard
- [ ] Multi-language support expansion

---

**Made with ❤️ in Morocco**
