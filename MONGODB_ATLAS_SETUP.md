# MongoDB Atlas Setup - Visual Guide

## 🎯 Goal
Get your login working in 5 minutes by connecting to MongoDB Atlas (free cloud database).

---

## Step 1: Create Account (2 minutes)

### 1.1 Go to MongoDB Atlas
Open browser: **https://www.mongodb.com/cloud/atlas/register**

### 1.2 Sign Up
- **Option A:** Click "Sign up with Google" (fastest)
- **Option B:** Click "Sign up with GitHub"
- **Option C:** Enter email and create password

### 1.3 Complete Profile
- Organization: `Atlass Jobs` (or your name)
- Project: `atlass-jobs-dev`
- Click "Finish"

---

## Step 2: Create Free Cluster (1 minute)

### 2.1 Build Database
You'll see: "Deploy a cloud database"
- Click **"Build a Database"** button

### 2.2 Choose Free Tier
You'll see pricing options:
- **M0 (FREE)** ← Choose this one
- M10 ($0.08/hr)
- M20 ($0.20/hr)

Click **"Create"** under M0 FREE

### 2.3 Choose Provider & Region
- **Provider:** AWS (default is fine)
- **Region:** Choose closest to you:
  - Europe: `eu-west-1` (Ireland)
  - Africa: `eu-west-1` (Ireland) or `me-south-1` (Bahrain)
  - Americas: `us-east-1` (Virginia)

### 2.4 Name Your Cluster
- Cluster Name: `Cluster0` (default is fine)
- Click **"Create Cluster"**

**Wait 1-3 minutes** for cluster to deploy (you'll see a progress bar)

---

## Step 3: Setup Database Access (1 minute)

### 3.1 Create Database User
You'll see: "How would you like to authenticate your connection?"

**Username/Password** tab:
- Username: `atlassjobs`
- Password: Click "Autogenerate Secure Password" 
  - **COPY THIS PASSWORD!** You'll need it.
  - Or use: `AtlassJobs2026`

Click **"Create User"**

### 3.2 Add Your IP Address
You'll see: "Where would you like to connect from?"

- Click **"Add My Current IP Address"**
- Or click **"Allow Access from Anywhere"** (easier for development)
  - IP Address: `0.0.0.0/0`
  - Description: `Allow all`

Click **"Add Entry"**

Click **"Finish and Close"**

---

## Step 4: Get Connection String (1 minute)

### 4.1 Connect to Cluster
- Click **"Connect"** button on your cluster
- Choose **"Drivers"** (or "Connect your application")

### 4.2 Select Driver
- Driver: **Node.js** (or any, doesn't matter)
- Version: Latest

### 4.3 Copy Connection String
You'll see a connection string like:
```
mongodb+srv://atlassjobs:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Click "Copy"**

### 4.4 Replace Password
Replace `<password>` with your actual password:

**Before:**
```
mongodb+srv://atlassjobs:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**After:**
```
mongodb+srv://atlassjobs:AtlassJobs2026@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### 4.5 Add Database Name
Add `/atlass_jobs` before the `?`:

**Before:**
```
mongodb+srv://atlassjobs:AtlassJobs2026@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**After:**
```
mongodb+srv://atlassjobs:AtlassJobs2026@cluster0.xxxxx.mongodb.net/atlass_jobs?retryWrites=true&w=majority
```

---

## Step 5: Update Backend Configuration (1 minute)

### 5.1 Open .env File
```bash
cd backend
nano .env
# Or use your favorite editor
```

### 5.2 Find MONGODB_URI Line
Look for:
```env
MONGODB_URI=mongodb://root:password@localhost:27017
```

### 5.3 Replace with Atlas Connection String
Change to:
```env
MONGODB_URI=mongodb+srv://atlassjobs:AtlassJobs2026@cluster0.xxxxx.mongodb.net/atlass_jobs?retryWrites=true&w=majority
```

**Important:** Use YOUR connection string (with your cluster URL)!

### 5.4 Save File
- In nano: Press `Ctrl+X`, then `Y`, then `Enter`
- In VS Code: Press `Ctrl+S`

---

## Step 6: Seed Database (1 minute)

### 6.1 Run Seeder
```bash
cd backend
php artisan db:seed
```

**Expected output:**
```
Seeding: Database\Seeders\DatabaseSeeder
Seeded:  Database\Seeders\DatabaseSeeder (XXX ms)
Database seeding completed successfully.
```

### 6.2 Verify Data
```bash
php artisan tinker --execute="
echo 'Users: ' . \App\Models\User::count() . PHP_EOL;
echo 'Jobs: ' . \App\Models\JobOffer::count() . PHP_EOL;
"
```

**Expected output:**
```
Users: 11
Jobs: 9
```

---

## Step 7: Restart Backend (30 seconds)

### 7.1 Stop Current Server
In the terminal running backend:
- Press `Ctrl+C`

### 7.2 Clear Cache
```bash
php artisan config:clear
```

### 7.3 Start Server Again
```bash
php artisan serve --host=localhost --port=8001
```

**Expected output:**
```
INFO  Server running on [http://localhost:8001].
```

---

## Step 8: Test Login! 🎉

### 8.1 Open Browser
Go to: **http://localhost:5174/login**

### 8.2 Enter Credentials
- **Email:** `candidate1@example.com`
- **Password:** `Candidate@123`

### 8.3 Click "Sign In"

### 8.4 Success! ✅
You should:
- See toast: "Login successful!"
- Redirect to: `/dashboard`
- See: "Welcome, Candidate 1!"

---

## ✅ Verification Checklist

After completing all steps:

- [ ] MongoDB Atlas cluster is created
- [ ] Database user is created
- [ ] IP address is whitelisted
- [ ] Connection string is copied
- [ ] `backend/.env` is updated with Atlas URI
- [ ] Database is seeded (`php artisan db:seed`)
- [ ] Backend server is restarted
- [ ] Can login at http://localhost:5174/login
- [ ] Redirects to dashboard after login

---

## 🔍 Troubleshooting

### Error: "Connection timeout"

**Cause:** IP not whitelisted

**Fix:**
1. Go to Atlas dashboard
2. Network Access → Add IP Address
3. Use `0.0.0.0/0` to allow all IPs

### Error: "Authentication failed"

**Cause:** Wrong password in connection string

**Fix:**
1. Check password in Atlas (Database Access)
2. Update password in `backend/.env`
3. Make sure no special characters are URL-encoded

### Error: "Database not found"

**Cause:** Missing database name in connection string

**Fix:**
Add `/atlass_jobs` before the `?`:
```
mongodb+srv://user:pass@cluster.net/atlass_jobs?retryWrites=true
```

### Error: "User not found" when logging in

**Cause:** Database not seeded

**Fix:**
```bash
cd backend
php artisan db:seed
```

---

## 🎯 Test Accounts

After seeding, you can login with:

| Email                      | Password       | Role       |
|----------------------------|----------------|------------|
| candidate1@example.com     | Candidate@123  | Candidate  |
| candidate2@example.com     | Candidate@123  | Candidate  |
| candidate3@example.com     | Candidate@123  | Candidate  |
| candidate4@example.com     | Candidate@123  | Candidate  |
| candidate5@example.com     | Candidate@123  | Candidate  |
| enterprise1@example.com    | Enterprise@123 | Enterprise |
| enterprise2@example.com    | Enterprise@123 | Enterprise |
| enterprise3@example.com    | Enterprise@123 | Enterprise |
| staff1@atlass-jobs.ma      | Staff@123      | Staff      |
| staff2@atlass-jobs.ma      | Staff@123      | Staff      |
| admin@atlass-jobs.ma       | Admin@123      | Admin      |

---

## 📊 View Your Data in Atlas

### Browse Collections
1. Go to Atlas dashboard
2. Click "Browse Collections"
3. You'll see:
   - `users` (11 documents)
   - `job_offers` (9 documents)
   - `categories` (8 documents)
   - `companies` (3 documents)
   - `profiles` (5 documents)
   - `personal_access_tokens` (created when you login)

### Monitor Activity
- Click "Metrics" to see database activity
- Click "Real-time" to see live queries

---

## 💡 Pro Tips

### Tip 1: Save Connection String
Keep your connection string in a safe place (password manager).

### Tip 2: Use Environment Variables
For production, use environment variables instead of hardcoding.

### Tip 3: Enable Backups
Atlas M0 doesn't have automatic backups, but you can:
- Export data regularly
- Upgrade to M10+ for automatic backups

### Tip 4: Monitor Usage
- Atlas M0 has limits: 512 MB storage, shared RAM
- Check usage in Atlas dashboard
- Upgrade if needed (but M0 is fine for development)

### Tip 5: Multiple Environments
Create separate clusters for:
- Development: `atlass-jobs-dev`
- Staging: `atlass-jobs-staging`
- Production: `atlass-jobs-prod`

---

## 🚀 Next Steps

Once login is working:

1. ✅ Test registration
2. ✅ Complete profile setup
3. ✅ Browse job offers
4. ✅ Apply to jobs
5. ✅ Test enterprise features
6. ✅ Test staff moderation
7. ✅ Test admin dashboard

---

## 📞 Need Help?

### Check Connection
```bash
cd backend
php artisan tinker --execute="
try {
  DB::connection('mongodb')->getMongoDB()->command(['ping' => 1]);
  echo 'Connected to MongoDB Atlas!';
} catch (Exception \$e) {
  echo 'Error: ' . \$e->getMessage();
}
"
```

### Run Diagnostic
```bash
./diagnose-auth.sh
```

### Check Logs
```bash
tail -f backend/storage/logs/laravel.log
```

---

**That's it!** Your login should now work perfectly. 🎉

**Time taken:** ~5 minutes  
**Cost:** FREE forever  
**Difficulty:** Easy ⭐☆☆
