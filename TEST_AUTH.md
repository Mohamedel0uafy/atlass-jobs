# Authentication Testing Guide

## ✅ Backend is Working!

Both login and registration endpoints are now working correctly without CSRF issues.

## Test Results

### Login Test ✅
```bash
curl -X POST http://localhost:8001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate1@example.com",
    "password": "Candidate@123"
  }'

Response: "Login successful." + token
```

### Registration Test ✅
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

Response: "Registration successful!" + token
```

## What Was Fixed

### Problem
- 419 CSRF Token Mismatch error
- Sanctum's `EnsureFrontendRequestsAreStateful` middleware was checking for CSRF tokens
- We're using token-based auth, not session-based

### Solution
Disabled Sanctum's stateful middleware in `backend/bootstrap/app.php`:

```php
// Before (causing 419 errors)
$middleware->api(prepend: [
    \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
]);

// After (no CSRF checks)
// Commented out - using token-based auth instead
```

## Frontend Testing

### 1. Start Frontend
```bash
cd frontend
npm run dev
```

### 2. Test Registration
1. Go to: http://localhost:5174/register
2. Fill in:
   - Name: `John Doe`
   - Email: `john@test.com`
   - Password: `password123`
   - Confirm: `password123`
   - Role: `Candidate`
3. Click "Create Account"
4. Should redirect to `/dashboard`

### 3. Test Login
1. Go to: http://localhost:5174/login
2. Fill in:
   - Email: `candidate1@example.com`
   - Password: `Candidate@123`
3. Click "Sign In"
4. Should redirect to `/dashboard`

## Existing Test Accounts

```
Candidate:
Email: candidate1@example.com
Password: Candidate@123

Enterprise:
Email: enterprise1@example.com
Password: Enterprise@123

Admin:
Email: admin@atlass-jobs.ma
Password: Admin@123
```

## Browser Console Check

Open DevTools (F12) and check:

### Successful Registration/Login
```javascript
// Check localStorage
localStorage.getItem('auth_token')  // Should show token
localStorage.getItem('auth-user')   // Should show user data

// Check network tab
// POST /api/v1/auth/register or /login
// Status: 200 or 201
// Response: { message, user, token }
```

### If Still Getting Errors

1. **Clear browser cache**:
   ```javascript
   localStorage.clear()
   sessionStorage.clear()
   ```

2. **Hard refresh**: Ctrl+Shift+R (or Cmd+Shift+R on Mac)

3. **Check backend is running**:
   ```bash
   curl http://localhost:8001/api/v1/jobs
   ```

4. **Restart backend**:
   ```bash
   cd backend
   php artisan config:clear
   php artisan serve --host=0.0.0.0 --port=8001
   ```

## API Flow

### Registration Flow
```
1. User fills form → Frontend
2. POST /api/v1/auth/register → Backend
3. Validate data
4. Create user in MongoDB
5. Generate token
6. Return { user, token }
7. Frontend saves token → localStorage
8. Frontend saves user → Zustand store
9. Redirect to /dashboard
```

### Login Flow
```
1. User enters credentials → Frontend
2. POST /api/v1/auth/login → Backend
3. Validate credentials
4. Check password hash
5. Generate token
6. Return { user, token }
7. Frontend saves token → localStorage
8. Frontend saves user → Zustand store
9. Redirect to /dashboard
```

## Token Authentication

### How Tokens Work

1. **Registration/Login**: Server generates 64-character random token
2. **Storage**: Token saved in localStorage as `auth_token`
3. **Requests**: Token sent in `Authorization: Bearer {token}` header
4. **Validation**: Backend hashes token and checks MongoDB
5. **Logout**: Token deleted from database

### Token Format
```
Plain token (sent to client):
"3c6f5b63495dba3ebb0641c67563b1986fbcb839080de02125d98fa14d368f6c"

Hashed token (stored in DB):
SHA-256 hash of plain token
```

## Troubleshooting

### Error: "Invalid credentials"
- Check email and password are correct
- Password is case-sensitive
- Use test accounts listed above

### Error: "Email already exists"
- Email is already registered
- Use different email or login instead

### Error: "Passwords do not match"
- Ensure password and confirmation are identical
- Check for extra spaces

### Error: Network Error / Connection Refused
- Backend not running
- Start with: `cd backend && php artisan serve --port=8001`

### Error: 419 (should be fixed now)
- Clear Laravel cache: `php artisan config:clear`
- Restart backend server

## Success Indicators

### Registration Success
- ✅ Toast message: "Registration successful! Welcome!"
- ✅ Redirected to `/dashboard`
- ✅ See welcome message with user name
- ✅ Token in localStorage
- ✅ User data in Zustand store

### Login Success
- ✅ Toast message: "Login successful!"
- ✅ Redirected to `/dashboard`
- ✅ See welcome message with user name
- ✅ Token in localStorage
- ✅ User data in Zustand store

## Next Steps After Login

1. ✅ Complete your profile
2. ✅ Browse job offers
3. ✅ Apply to jobs
4. ✅ Track applications
5. ✅ Save favorite jobs

## MongoDB Verification

Check if user was created:

```bash
# Connect to MongoDB
mongosh

# Switch to database
use atlass_jobs

# Find user
db.users.findOne({ email: "john@test.com" })

# Count users
db.users.countDocuments()

# Find all candidates
db.users.find({ role: "candidate" })
```

## Production Considerations

For production deployment:

1. ✅ Enable email verification
2. ✅ Add password reset functionality
3. ✅ Implement token expiration
4. ✅ Add rate limiting
5. ✅ Enable HTTPS only
6. ✅ Strengthen password requirements
7. ✅ Add 2FA for sensitive accounts
8. ✅ Implement session management
9. ✅ Add audit logging
10. ✅ Enable CORS restrictions
