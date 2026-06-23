# Token Authentication - Issue Analysis & Solution

## 🔍 Root Cause

Your login and registration are **failing because MongoDB is not running**. The authentication system is correctly implemented, but it cannot function without a database connection.

## 📊 Current Implementation (Already Correct)

### Backend Token System ✅

**Token Generation** (`AuthController.php`):
```php
// Generate 64-character random token
$token = bin2hex(random_bytes(32));

// Store hashed version in MongoDB
PersonalAccessToken::create([
    'tokenable_type' => get_class($user),
    'tokenable_id' => $user->_id,
    'name' => 'auth-token',
    'token' => hash('sha256', $token),  // SHA-256 hash
    'abilities' => ['*'],
]);

// Return plain token to client
return response()->json([
    'user' => $user,
    'token' => $token,  // Plain token for client
]);
```

**Token Validation** (`AuthenticateWithToken.php`):
```php
// Extract token from Authorization header
$token = $request->bearerToken();

// Hash incoming token
$hashedToken = hash('sha256', $token);

// Find in MongoDB
$accessToken = PersonalAccessToken::where('token', $hashedToken)->first();

// Load user
$user = User::find($accessToken->tokenable_id);

// Attach to request
$request->setUserResolver(function () use ($user) {
    return $user;
});
```

### Frontend Token Handling ✅

**Storage** (`authStore.js`):
```javascript
setUser: (user, token) => {
  set({ user, token, isAuthenticated: !!user })
  localStorage.setItem('auth-user', JSON.stringify(user))
  localStorage.setItem('auth_token', token)
}
```

**API Requests** (`axios.js`):
```javascript
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

## ❌ The Problem

When you try to login/register:

1. ✅ Frontend sends request to backend
2. ✅ Backend validates credentials
3. ✅ Backend generates token
4. ❌ **Backend tries to save token to MongoDB** → **FAILS** (MongoDB not running)
5. ❌ Request returns error
6. ❌ User cannot login

## ✅ The Solution

**Start MongoDB** using one of these methods:

### Option 1: Docker (Fastest)
```bash
cd backend
docker-compose up -d mongodb redis
php artisan db:seed
```

### Option 2: Local Installation
```bash
# Install MongoDB
sudo apt install mongodb-org
sudo systemctl start mongod

# Update backend/.env
MONGODB_URI=mongodb://localhost:27017

# Seed database
cd backend && php artisan db:seed
```

### Option 3: MongoDB Atlas (Cloud)
```bash
# 1. Create free cluster at mongodb.com/atlas
# 2. Get connection string
# 3. Update backend/.env:
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/atlass_jobs

# 4. Seed database
cd backend && php artisan db:seed
```

## 🛠️ Helper Scripts Created

### 1. `diagnose-auth.sh`
Checks status of all services and identifies issues.

```bash
./diagnose-auth.sh
```

**Output:**
- ✅/❌ MongoDB status
- ✅/❌ Backend status
- ✅/❌ Frontend status
- ✅/❌ Database connection
- ✅/❌ Database content

### 2. `start-mongodb.sh`
Automatically starts MongoDB using available method.

```bash
./start-mongodb.sh
```

**Actions:**
- Tries Docker first
- Falls back to local MongoDB
- Provides manual instructions if needed
- Tests connection after starting

### 3. `test-auth-api.sh`
Tests all authentication endpoints.

```bash
./test-auth-api.sh
```

**Tests:**
- ✅ Registration endpoint
- ✅ Login endpoint
- ✅ Protected route access
- ✅ Logout endpoint
- ✅ Token invalidation

## 📖 Documentation Created

### `TOKEN_FIX_GUIDE.md`
Comprehensive guide with:
- 3 MongoDB setup options (Docker/Local/Atlas)
- Step-by-step instructions
- Troubleshooting section
- Test procedures
- Success checklist

## 🧪 Testing After Fix

### 1. Run Diagnostic
```bash
./diagnose-auth.sh
```

Should show all green checkmarks ✅

### 2. Test API
```bash
./test-auth-api.sh
```

Should pass all 4 tests ✅

### 3. Test in Browser
```bash
# Start frontend
cd frontend && npm run dev

# Go to http://localhost:5174/register
# Create account → Should redirect to dashboard ✅
```

## 📋 Verification Checklist

After starting MongoDB:

- [ ] MongoDB is running
- [ ] Backend can connect to MongoDB
- [ ] Database is seeded with test data
- [ ] Registration creates user and returns token
- [ ] Login validates credentials and returns token
- [ ] Token is saved in localStorage
- [ ] Protected routes work with token
- [ ] Logout deletes token from database

## 🎯 Expected Behavior

### Successful Registration
```json
POST /api/v1/auth/register
{
  "name": "John Doe",
  "email": "john@test.com",
  "password": "password123",
  "password_confirmation": "password123",
  "role": "candidate"
}

Response (201):
{
  "message": "Registration successful!",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@test.com",
    "role": "candidate"
  },
  "token": "3c6f5b63495dba3ebb0641c67563b1986fbcb839080de02125d98fa14d368f6c"
}
```

### Successful Login
```json
POST /api/v1/auth/login
{
  "email": "candidate1@example.com",
  "password": "Candidate@123"
}

Response (200):
{
  "message": "Login successful.",
  "user": { ... },
  "token": "844693...",
  "requires_2fa": false
}
```

### Protected Route Access
```bash
GET /api/v1/auth/me
Authorization: Bearer 3c6f5b63495dba3ebb0641c67563b1986fbcb839080de02125d98fa14d368f6c

Response (200):
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@test.com",
  "role": "candidate"
}
```

## 🔐 Security Features (Already Implemented)

- ✅ Tokens are hashed with SHA-256 before storage
- ✅ Plain tokens never stored in database
- ✅ Tokens are 64 characters (256 bits of entropy)
- ✅ Tokens are deleted on logout
- ✅ Failed login attempts are tracked
- ✅ Account lockout after 5 failed attempts
- ✅ Passwords are hashed with bcrypt
- ✅ CORS properly configured
- ✅ Security headers middleware active

## 📊 Database Schema

### `users` Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (candidate|enterprise|staff|admin),
  email_verified_at: Date,
  is_active: Boolean,
  last_login_at: Date,
  failed_login_attempts: Number,
  locked_until: Date,
  created_at: Date,
  updated_at: Date
}
```

### `personal_access_tokens` Collection
```javascript
{
  _id: ObjectId,
  tokenable_type: String ("App\\Models\\User"),
  tokenable_id: ObjectId (user._id),
  name: String ("auth-token"),
  token: String (SHA-256 hash),
  abilities: Array (["*"]),
  last_used_at: Date,
  expires_at: Date,
  created_at: Date,
  updated_at: Date
}
```

## 🚀 Next Steps After Fix

Once MongoDB is running and authentication works:

1. ✅ Test registration and login
2. ✅ Complete profile setup flow
3. ✅ Test job browsing and application
4. ✅ Test enterprise job posting
5. ✅ Test staff moderation
6. ✅ Test admin dashboard

## 📞 Support

If issues persist after starting MongoDB:

1. **Check Laravel logs:**
   ```bash
   tail -f backend/storage/logs/laravel.log
   ```

2. **Check MongoDB connection:**
   ```bash
   cd backend
   php artisan tinker --execute="DB::connection('mongodb')->getMongoDB()->command(['ping' => 1]);"
   ```

3. **Clear Laravel cache:**
   ```bash
   cd backend
   php artisan config:clear
   php artisan cache:clear
   php artisan route:clear
   ```

4. **Check browser console:**
   - Open DevTools (F12)
   - Check Network tab for API requests
   - Check Console tab for errors
   - Check Application tab for localStorage

## 📝 Summary

**The authentication system is correctly implemented.** The only issue is that MongoDB is not running, which prevents the system from storing and retrieving authentication tokens.

**Solution:** Start MongoDB using one of the provided methods, then test authentication.

**Files Created:**
- ✅ `TOKEN_FIX_GUIDE.md` - Detailed fix instructions
- ✅ `diagnose-auth.sh` - Diagnostic script
- ✅ `start-mongodb.sh` - MongoDB startup script
- ✅ `test-auth-api.sh` - Authentication testing script
- ✅ `TOKEN_AUTHENTICATION_SUMMARY.md` - This file

**No code changes needed** - just start MongoDB! 🚀

---

**Last Updated:** May 24, 2026
**Status:** Ready to fix - Start MongoDB and test!
