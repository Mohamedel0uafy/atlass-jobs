# Registration & Login Guide

## ✅ Registration is Now Working!

When a candidate or enterprise registers, their data is automatically saved to the MongoDB database and they can immediately access their personal space.

## How It Works

### 1. Registration Process

**Frontend** (`/register`):
- User fills in: Name, Email, Password, Password Confirmation
- Selects role: Candidate or Enterprise
- Clicks "Create Account"

**Backend** (`POST /api/v1/auth/register`):
- Validates input data
- Creates user in MongoDB
- Auto-verifies email (for development)
- Generates authentication token
- Returns user data + token

**Result**:
- User is automatically logged in
- Token saved in localStorage
- Redirected to their dashboard

### 2. What Gets Saved in Database

```javascript
{
  _id: "unique_mongodb_id",
  name: "User Name",
  email: "user@example.com",
  password: "hashed_password",  // Securely hashed
  role: "candidate",  // or "enterprise"
  is_active: true,
  email_verified_at: "2026-05-23T16:12:16.343Z",
  created_at: "2026-05-23T16:12:16.732Z",
  updated_at: "2026-05-23T16:12:16.732Z"
}
```

### 3. After Registration

**Candidates** are redirected to: `/dashboard`
- View their profile completion status
- Browse job offers
- Apply to jobs
- Track applications

**Enterprises** are redirected to: `/enterprise/dashboard`
- Post job offers
- Manage applications
- View company profile

## Password Requirements

- **Minimum**: 8 characters
- **No special requirements** (for ease of use)
- Must match confirmation

Examples of valid passwords:
- ✅ `password123`
- ✅ `mypassword`
- ✅ `Test1234`
- ✅ `Welcome2024`

## Testing Registration

### Test Account 1 - Candidate
```
Name: John Doe
Email: john@example.com
Password: password123
Password Confirmation: password123
Role: Candidate
```

### Test Account 2 - Enterprise
```
Name: Tech Company
Email: company@example.com
Password: password123
Password Confirmation: password123
Role: Enterprise
```

### Using cURL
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

## Login After Registration

Users can login with their credentials:

```bash
curl -X POST http://localhost:8001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## Candidate Dashboard Features

After registration, candidates see:

### Stats Cards
- **Applications**: Number of job applications submitted
- **Saved Jobs**: Jobs bookmarked for later
- **Profile Complete**: Percentage of profile completion

### Quick Actions
1. **Complete Profile**: Set up full candidate profile
2. **Search Jobs**: Browse available job offers
3. **View Applications**: Track application status
4. **Logout**: Sign out of account

## Database Collections

### Users Collection
```javascript
db.users.find({ role: "candidate" })
```

### Personal Access Tokens Collection
```javascript
db.personal_access_tokens.find({ tokenable_id: "user_id" })
```

## Verification

### Check if User Exists
```bash
# In MongoDB shell or Compass
db.users.findOne({ email: "test@example.com" })
```

### Check User Count
```bash
# Backend terminal
cd backend
php artisan tinker
>>> \App\Models\User::count()
>>> \App\Models\User::where('role', 'candidate')->count()
```

## Common Issues & Solutions

### Issue 1: "Email already exists"

**Cause**: Email is already registered

**Solution**: Use a different email or login with existing account

### Issue 2: "Passwords do not match"

**Cause**: Password and confirmation don't match

**Solution**: Ensure both password fields have the same value

### Issue 3: "Password must be at least 8 characters"

**Cause**: Password is too short

**Solution**: Use a password with 8+ characters

### Issue 4: Registration succeeds but can't login

**Cause**: Token not saved properly

**Solution**: 
```javascript
// Check browser console for errors
// Clear localStorage and try again
localStorage.clear()
```

## Security Features

### Password Hashing
- Passwords are hashed using bcrypt
- Never stored in plain text
- Cannot be reversed

### Token Authentication
- Secure random tokens (64 characters)
- Stored as SHA-256 hash in database
- Expires on logout

### Account Protection
- Failed login attempts tracked
- Account locks after 5 failed attempts
- Auto-unlocks after 15 minutes

## API Endpoints

### Register
```
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "string",
  "email": "string",
  "password": "string",
  "password_confirmation": "string",
  "role": "candidate|enterprise"
}

Response 201:
{
  "message": "Registration successful!",
  "user": { ... },
  "token": "..."
}
```

### Login
```
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "string",
  "password": "string"
}

Response 200:
{
  "message": "Login successful.",
  "user": { ... },
  "token": "..."
}
```

### Get Current User
```
GET /api/v1/auth/me
Authorization: Bearer {token}

Response 200:
{
  "name": "...",
  "email": "...",
  "role": "...",
  ...
}
```

### Logout
```
POST /api/v1/auth/logout
Authorization: Bearer {token}

Response 200:
{
  "message": "Logged out successfully."
}
```

## Frontend Flow

```
1. User visits /register
2. Fills registration form
3. Submits form
4. Frontend sends POST to /api/v1/auth/register
5. Backend creates user in MongoDB
6. Backend returns user + token
7. Frontend saves token to localStorage
8. Frontend saves user to Zustand store
9. Frontend redirects to dashboard
10. User sees their personal space
```

## Existing Test Accounts

From the seeder, you can also use:

```
Candidate 1:
Email: candidate1@example.com
Password: Candidate@123

Enterprise 1:
Email: enterprise1@example.com
Password: Enterprise@123

Admin:
Email: admin@atlass-jobs.ma
Password: Admin@123
```

## Next Steps

After registration, users can:

1. ✅ **Complete Profile** - Add skills, experience, education
2. ✅ **Browse Jobs** - Search and filter job offers
3. ✅ **Apply to Jobs** - Submit applications
4. ✅ **Track Applications** - Monitor application status
5. ✅ **Save Jobs** - Bookmark interesting positions

## Development Notes

- Email verification is disabled for development
- All registered users are auto-verified
- Tokens don't expire (for development)
- In production, add email verification flow
- In production, add token expiration
- In production, add password reset functionality
