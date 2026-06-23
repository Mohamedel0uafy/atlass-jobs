# API & Login Fix - Complete Implementation

## Issues Fixed

### 1. Login Error (500 Internal Server Error)
**Problem**: Sanctum's `PersonalAccessToken` was trying to use SQL database while the project uses MongoDB.

**Solution**: Created custom MongoDB-compatible token authentication system.

### 2. Job Offers API
**Problem**: No job offers data available.

**Solution**: Created comprehensive database seeder with realistic job data.

## Changes Made

### Backend

#### 1. Custom Token Authentication System

**Created Files:**
- `backend/app/Models/PersonalAccessToken.php` - MongoDB model for tokens
- `backend/app/Http/Middleware/AuthenticateWithToken.php` - Custom auth middleware

**Modified Files:**
- `backend/app/Http/Controllers/Auth/AuthController.php`
  - Updated login to create custom tokens
  - Updated logout to delete tokens from MongoDB
  
- `backend/routes/api.php`
  - Changed from `auth:sanctum` to `auth.token` middleware
  - Moved logout to protected routes

- `backend/bootstrap/app.php`
  - Registered `auth.token` middleware alias

#### 2. Database Seeder

**File**: `backend/database/seeders/DatabaseSeeder.php`

**Seeded Data:**
- **8 Categories**: IT, Commerce, Engineering, Health, Education, Finance, Marketing, HR
- **3 Enterprise Users** with companies:
  - Tech Solutions Agadir (Informatique)
  - Commerce Plus (Commerce)
  - Innovation Hub (Technologie)
- **9 Job Offers** across different categories and cities
- **5 Candidate Users** with profiles
- **1 Admin User**
- **2 Staff Users**

**Test Accounts:**
```
Candidate: candidate1@example.com / Candidate@123
Enterprise: enterprise1@example.com / Enterprise@123
Admin: admin@atlass-jobs.ma / Admin@123
Staff: staff1@atlass-jobs.ma / Staff@123
```

### Frontend

#### 1. Jobs Page Enhancement

**File**: `frontend/src/pages/public/Jobs.jsx`

**Features:**
- Real-time job fetching from API
- Search functionality
- City filter
- Contract type filter (CDI/CDD/Stage)
- Loading states
- Empty states
- Responsive grid layout
- Dark mode support
- Bilingual (French/Arabic)

## API Endpoints

### Authentication

**POST** `/api/v1/auth/login`
```json
Request:
{
  "email": "candidate1@example.com",
  "password": "Candidate@123"
}

Response:
{
  "message": "Login successful.",
  "user": { ... },
  "token": "844693...",
  "requires_2fa": false
}
```

**POST** `/api/v1/auth/logout`
```
Headers:
Authorization: Bearer {token}

Response:
{
  "message": "Logged out successfully."
}
```

**GET** `/api/v1/auth/me`
```
Headers:
Authorization: Bearer {token}

Response:
{
  "name": "Candidate 1",
  "email": "candidate1@example.com",
  "role": "candidate",
  ...
}
```

### Job Offers

**GET** `/api/v1/jobs`
```
Query Parameters:
- search: string (searches in title and description)
- city: string (filters by city)
- type: string (CDI, CDD, Stage)
- category_id: string (filters by category)

Response:
{
  "data": [
    {
      "id": "...",
      "title": "Poste 1",
      "description": "...",
      "city": "Agadir",
      "type": "CDI",
      "deadline": "2026-06-21T23:00:00.000000Z",
      "company": { ... },
      "category": { ... }
    }
  ],
  "current_page": 1,
  "per_page": 20,
  "total": 9
}
```

**GET** `/api/v1/jobs/{id}`
```
Response:
{
  "id": "...",
  "title": "...",
  "description": "...",
  "skills_required": ["Skill 1", "Skill 2"],
  "company": { ... },
  "category": { ... }
}
```

## How Token Authentication Works

1. **Login**: User submits credentials
2. **Token Generation**: Server creates random 64-character token
3. **Token Storage**: Hashed token (SHA-256) stored in MongoDB
4. **Response**: Plain token returned to client
5. **Client Storage**: Token saved in localStorage
6. **Requests**: Token sent in `Authorization: Bearer {token}` header
7. **Validation**: Middleware hashes incoming token and checks MongoDB
8. **User Resolution**: User loaded and attached to request

## Testing

### Test Login
```bash
curl -X POST http://localhost:8001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"candidate1@example.com","password":"Candidate@123"}'
```

### Test Jobs API
```bash
curl http://localhost:8001/api/v1/jobs
```

### Test Protected Route
```bash
TOKEN="your_token_here"
curl http://localhost:8001/api/v1/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

## Database Commands

### Reseed Database
```bash
cd backend
php artisan tinker --execute="DB::connection('mongodb')->getMongoDB()->drop();"
php artisan db:seed
```

### Check Collections
```bash
php artisan tinker
>>> DB::connection('mongodb')->getMongoDB()->listCollections()
>>> \App\Models\JobOffer::count()
>>> \App\Models\User::count()
```

## Frontend Usage

### Fetch Jobs
```javascript
import api from '../../api/axios'

const response = await api.get('/jobs', {
  params: {
    city: 'Agadir',
    type: 'CDI',
    search: 'developer'
  }
})
const jobs = response.data.data
```

### Login
```javascript
const response = await authAPI.login({
  email: 'candidate1@example.com',
  password: 'Candidate@123'
})

// Save token
localStorage.setItem('auth_token', response.data.token)
// Save user
setUser(response.data.user, response.data.token)
```

## Job Offers in Database

Current seeded jobs include:
1. **Poste 1 - Tech Solutions Agadir** (IT, Agadir, CDI)
2. **Poste 2 - Tech Solutions Agadir** (Commerce, Agadir, CDD)
3. **Poste 3 - Tech Solutions Agadir** (IT, Agadir, Stage)
4. **Poste 1 - Commerce Plus** (IT, Taroudant, Stage)
5. **Poste 2 - Commerce Plus** (Commerce, Taroudant, CDI)
6. **Poste 3 - Commerce Plus** (IT, Taroudant, CDD)
7. **Poste 1 - Innovation Hub** (IT, Agadir, CDD)
8. **Poste 2 - Innovation Hub** (Commerce, Agadir, Stage)
9. **Poste 3 - Innovation Hub** (IT, Agadir, CDI)

## Next Steps

1. ✅ Login working with token authentication
2. ✅ Jobs API returning data
3. ✅ Frontend displaying jobs
4. 🔄 Create job detail page
5. 🔄 Add application functionality
6. 🔄 Add job posting for enterprises
7. 🔄 Add admin approval workflow
