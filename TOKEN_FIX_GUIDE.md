# Token Authentication Fix Guide

## 🔍 Problem Identified

Your login and registration are **failing because MongoDB is not running**. The token authentication system needs MongoDB to:
1. Store generated tokens after login/registration
2. Validate tokens on protected API requests
3. Manage user sessions

## ✅ Solution: Start MongoDB

You have **3 options** to get MongoDB running:

---

## Option 1: Docker (Recommended) 🐳

### Prerequisites
```bash
# Check if Docker is installed
docker --version

# If not installed:
sudo apt update
sudo apt install docker.io docker-compose
sudo systemctl enable docker
sudo systemctl start docker
sudo usermod -aG docker $USER
# Log out and back in for group changes
```

### Start MongoDB with Docker Compose
```bash
cd backend

# Start only MongoDB and Redis (lightweight)
docker-compose up -d mongodb redis

# Or use Laravel Sail (includes all services)
./vendor/bin/sail up -d

# Check if MongoDB is running
docker ps | grep mongo
```

### Verify Connection
```bash
# Test MongoDB connection
php artisan tinker --execute="echo 'MongoDB Status: ' . (DB::connection('mongodb')->getMongoDB()->command(['ping' => 1])->toArray()[0]->ok ? 'Connected' : 'Failed') . PHP_EOL;"
```

---

## Option 2: Local MongoDB Installation 💻

### Install MongoDB on Linux
```bash
# Import MongoDB public GPG key
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
   sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor

# Add MongoDB repository
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | \
   sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Install MongoDB
sudo apt update
sudo apt install -y mongodb-org

# Start MongoDB service
sudo systemctl start mongod
sudo systemctl enable mongod

# Check status
sudo systemctl status mongod
```

### Update Backend .env
```env
# Change from Docker credentials to local
MONGODB_URI=mongodb://localhost:27017
MONGODB_DATABASE=atlass_jobs
```

### Verify Connection
```bash
cd backend
php artisan tinker --execute="echo 'Users: ' . \App\Models\User::count() . PHP_EOL;"
```

---

## Option 3: MongoDB Atlas (Cloud - Free Tier) ☁️

### Setup Steps

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up for free

2. **Create Cluster**
   - Click "Build a Database"
   - Choose "M0 Free" tier
   - Select region closest to you
   - Click "Create"

3. **Configure Access**
   - **Database Access**: Create user with password
   - **Network Access**: Add IP `0.0.0.0/0` (allow all) for development

4. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

5. **Update Backend .env**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/atlass_jobs?retryWrites=true&w=majority
   MONGODB_DATABASE=atlass_jobs
   ```

6. **Test Connection**
   ```bash
   cd backend
   php artisan tinker --execute="echo 'Connected to Atlas!' . PHP_EOL;"
   ```

---

## 🗄️ Seed the Database

Once MongoDB is running, populate it with test data:

```bash
cd backend

# Clear existing data (if any)
php artisan tinker --execute="DB::connection('mongodb')->getMongoDB()->drop();"

# Run seeder
php artisan db:seed

# Verify data
php artisan tinker --execute="
echo 'Users: ' . \App\Models\User::count() . PHP_EOL;
echo 'Job Offers: ' . \App\Models\JobOffer::count() . PHP_EOL;
echo 'Categories: ' . \App\Models\Category::count() . PHP_EOL;
echo 'Companies: ' . \App\Models\Company::count() . PHP_EOL;
"
```

---

## 🧪 Test Authentication

### 1. Test Registration (cURL)
```bash
curl -X POST http://localhost:8001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "password_confirmation": "password123",
    "role": "candidate"
  }'
```

**Expected Response:**
```json
{
  "message": "Registration successful!",
  "user": {
    "name": "Test User",
    "email": "test@example.com",
    "role": "candidate",
    "_id": "..."
  },
  "token": "3c6f5b63495dba3ebb0641c67563b1986fbcb839080de02125d98fa14d368f6c"
}
```

### 2. Test Login (cURL)
```bash
curl -X POST http://localhost:8001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate1@example.com",
    "password": "Candidate@123"
  }'
```

**Expected Response:**
```json
{
  "message": "Login successful.",
  "user": { ... },
  "token": "844693...",
  "requires_2fa": false
}
```

### 3. Test Protected Route
```bash
# Save token from login response
TOKEN="your_token_here"

curl http://localhost:8001/api/v1/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

**Expected Response:**
```json
{
  "name": "Candidate 1",
  "email": "candidate1@example.com",
  "role": "candidate",
  ...
}
```

---

## 🌐 Test in Browser

### 1. Start Both Servers
```bash
# Terminal 1: Backend
cd backend
php artisan serve --host=localhost --port=8001

# Terminal 2: Frontend
cd frontend
npm run dev
```

### 2. Test Registration
1. Go to http://localhost:5174/register
2. Fill in the form:
   - Name: `John Doe`
   - Email: `john@test.com`
   - Password: `password123`
   - Confirm: `password123`
   - Role: `Candidate`
3. Click "Create Account"
4. Should redirect to `/dashboard` with success message

### 3. Test Login
1. Go to http://localhost:5174/login
2. Use test credentials:
   - Email: `candidate1@example.com`
   - Password: `Candidate@123`
3. Click "Sign In"
4. Should redirect to `/dashboard`

### 4. Verify Token Storage
Open browser DevTools (F12) → Console:
```javascript
// Check if token is saved
localStorage.getItem('auth_token')
// Should show: "3c6f5b63495dba3ebb0641c67563b1986fbcb839080de02125d98fa14d368f6c"

// Check if user is saved
JSON.parse(localStorage.getItem('auth-user'))
// Should show user object
```

---

## 🔧 Troubleshooting

### Error: "Connection refused" or "No suitable servers found"
**Cause**: MongoDB is not running

**Fix**:
```bash
# Docker
docker ps | grep mongo
# If not running: docker-compose up -d mongodb

# Local
sudo systemctl status mongod
# If not running: sudo systemctl start mongod

# Atlas
# Check connection string in .env
# Verify IP whitelist in Atlas dashboard
```

### Error: "Invalid credentials"
**Cause**: User doesn't exist or wrong password

**Fix**:
```bash
# Check if user exists
cd backend
php artisan tinker --execute="\$user = \App\Models\User::where('email', 'candidate1@example.com')->first(); echo \$user ? 'User exists' : 'User not found';"

# If not found, run seeder
php artisan db:seed
```

### Error: "Invalid token" or "Unauthenticated"
**Cause**: Token not found in database or expired

**Fix**:
```bash
# Check tokens in database
php artisan tinker --execute="echo 'Tokens: ' . \App\Models\PersonalAccessToken::count() . PHP_EOL;"

# Clear old tokens and login again
php artisan tinker --execute="\App\Models\PersonalAccessToken::truncate();"
```

### Error: 419 CSRF Token Mismatch
**Cause**: Sanctum middleware interfering

**Fix**: Already fixed in `backend/bootstrap/app.php` (Sanctum middleware commented out)

### Frontend: Network Error
**Cause**: Backend not running or wrong URL

**Fix**:
```bash
# Check backend is running
curl http://localhost:8001/api/v1/jobs

# Check frontend .env
cat frontend/.env
# Should have: VITE_API_URL=http://localhost:8001/api/v1
```

---

## 📊 How Token Authentication Works

### Registration/Login Flow
```
1. User submits credentials
   ↓
2. Backend validates data
   ↓
3. Backend generates random 64-char token
   Plain: "3c6f5b63495dba3ebb0641c67563b1986fbcb839080de02125d98fa14d368f6c"
   ↓
4. Backend hashes token with SHA-256
   Hashed: "bb542ce84a48a19d4914ff56eaf701374427e0f939a42dee08e3e3e28445b738"
   ↓
5. Backend stores hashed token in MongoDB
   Collection: personal_access_tokens
   Fields: { token, tokenable_id, tokenable_type, name, abilities }
   ↓
6. Backend returns plain token to client
   Response: { user, token: "3c6f..." }
   ↓
7. Frontend saves token in localStorage
   Key: "auth_token"
   ↓
8. Frontend includes token in all requests
   Header: "Authorization: Bearer 3c6f..."
```

### Protected Request Flow
```
1. Frontend sends request with token
   Header: "Authorization: Bearer 3c6f..."
   ↓
2. Middleware extracts token
   ↓
3. Middleware hashes token
   ↓
4. Middleware queries MongoDB for hashed token
   ↓
5. If found: Load user and attach to request
   If not found: Return 401 Unauthorized
   ↓
6. Controller accesses user via $request->user()
```

---

## 🎯 Test Accounts (After Seeding)

| Role       | Email                      | Password       |
|------------|----------------------------|----------------|
| Admin      | admin@atlass-jobs.ma       | Admin@123      |
| Staff      | staff1@atlass-jobs.ma      | Staff@123      |
| Staff      | staff2@atlass-jobs.ma      | Staff@123      |
| Candidate  | candidate1@example.com     | Candidate@123  |
| Candidate  | candidate2@example.com     | Candidate@123  |
| Candidate  | candidate3@example.com     | Candidate@123  |
| Candidate  | candidate4@example.com     | Candidate@123  |
| Candidate  | candidate5@example.com     | Candidate@123  |
| Enterprise | enterprise1@example.com    | Enterprise@123 |
| Enterprise | enterprise2@example.com    | Enterprise@123 |
| Enterprise | enterprise3@example.com    | Enterprise@123 |

---

## ✅ Success Checklist

- [ ] MongoDB is running (Docker/Local/Atlas)
- [ ] Database is seeded with test data
- [ ] Backend server is running on port 8001
- [ ] Frontend server is running on port 5174
- [ ] Registration creates user and returns token
- [ ] Login validates credentials and returns token
- [ ] Token is saved in localStorage
- [ ] Protected routes work with token
- [ ] Logout deletes token from database

---

## 🚀 Quick Start (Recommended Path)

```bash
# 1. Start MongoDB with Docker
cd backend
docker-compose up -d mongodb redis

# 2. Seed database
php artisan db:seed

# 3. Start backend
php artisan serve --host=localhost --port=8001

# 4. Start frontend (new terminal)
cd frontend
npm run dev

# 5. Test in browser
# Go to: http://localhost:5174/register
# Create account and verify redirect to dashboard
```

---

## 📞 Still Having Issues?

1. **Check MongoDB connection**:
   ```bash
   cd backend
   php artisan tinker --execute="DB::connection('mongodb')->getMongoDB()->command(['ping' => 1]);"
   ```

2. **Check Laravel logs**:
   ```bash
   tail -f backend/storage/logs/laravel.log
   ```

3. **Check browser console** (F12):
   - Network tab for API requests
   - Console tab for JavaScript errors
   - Application tab for localStorage

4. **Clear everything and restart**:
   ```bash
   # Backend
   cd backend
   php artisan config:clear
   php artisan cache:clear
   php artisan route:clear
   
   # Frontend
   cd frontend
   rm -rf node_modules/.vite
   
   # Browser
   # Clear localStorage: localStorage.clear()
   # Hard refresh: Ctrl+Shift+R
   ```

---

**Last Updated**: May 24, 2026
**Status**: Ready to fix - Just start MongoDB!
