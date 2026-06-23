# 🚨 FIX YOUR LOGIN NOW - 5 Minutes

## The Error You're Seeing

```
500 (Internal Server Error)
connection refused calling hello on 'localhost:27017'
```

**Translation:** Backend can't connect to MongoDB because it's not running.

---

## ⚡ FASTEST FIX - MongoDB Atlas (5 minutes)

### Step 1: Create Free MongoDB Account (2 min)

1. Go to: **https://www.mongodb.com/cloud/atlas/register**
2. Sign up with Google/GitHub (fastest) or email
3. Click "Build a Database"
4. Choose **"M0 FREE"** tier
5. Choose region closest to you (e.g., Europe/Africa)
6. Click **"Create"**

### Step 2: Setup Access (1 min)

1. **Database Access** (left sidebar):
   - Click "Add New Database User"
   - Username: `atlassjobs`
   - Password: `AtlassJobs2026` (or generate one)
   - Click "Add User"

2. **Network Access** (left sidebar):
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

### Step 3: Get Connection String (1 min)

1. Go back to "Database" (left sidebar)
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://atlassjobs:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password

### Step 4: Update Backend (1 min)

Open `backend/.env` and change this line:

**FROM:**
```env
MONGODB_URI=mongodb://root:password@localhost:27017
```

**TO:** (paste your connection string)
```env
MONGODB_URI=mongodb+srv://atlassjobs:AtlassJobs2026@cluster0.xxxxx.mongodb.net/atlass_jobs?retryWrites=true&w=majority
```

**Important:** Add `/atlass_jobs` before the `?` in the connection string!

### Step 5: Seed Database & Restart (1 min)

```bash
# Seed the database
cd backend
php artisan db:seed

# Restart backend server
# Press Ctrl+C to stop current server, then:
php artisan serve --host=localhost --port=8001
```

### Step 6: Test Login ✅

1. Go to: **http://localhost:5174/login**
2. Email: `candidate1@example.com`
3. Password: `Candidate@123`
4. Click "Sign In"
5. **Should redirect to dashboard!** 🎉

---

## 🎯 Alternative: Install MongoDB Locally (10 min)

If you prefer local installation:

```bash
# Import MongoDB GPG key
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
  sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor

# Add MongoDB repository
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | \
  sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Install MongoDB
sudo apt update
sudo apt install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Update backend/.env
cd backend
sed -i 's|MONGODB_URI=mongodb://root:password@localhost:27017|MONGODB_URI=mongodb://localhost:27017|g' .env

# Seed database
php artisan db:seed

# Restart backend
php artisan serve --host=localhost --port=8001
```

Then test login at http://localhost:5174/login

---

## ✅ How to Know It's Working

### Before Fix ❌
```
Click "Sign In"
→ Error in console: 500 Internal Server Error
→ Toast: "Login failed"
→ Stays on login page
```

### After Fix ✅
```
Click "Sign In"
→ Toast: "Login successful!"
→ Redirects to /dashboard
→ Shows: "Welcome, Candidate 1!"
```

---

## 🆘 Still Not Working?

### Check MongoDB Connection

```bash
cd backend
php artisan tinker --execute="
try {
  DB::connection('mongodb')->getMongoDB()->command(['ping' => 1]);
  echo 'MongoDB Connected!';
} catch (Exception \$e) {
  echo 'MongoDB Error: ' . \$e->getMessage();
}
"
```

**Should show:** `MongoDB Connected!`

### Check Backend Logs

```bash
tail -f backend/storage/logs/laravel.log
```

Look for connection errors.

### Clear Laravel Cache

```bash
cd backend
php artisan config:clear
php artisan cache:clear
php artisan route:clear
```

Then restart backend server.

---

## 📊 Test Accounts (After Seeding)

| Email                      | Password       | Role       |
|----------------------------|----------------|------------|
| candidate1@example.com     | Candidate@123  | Candidate  |
| candidate2@example.com     | Candidate@123  | Candidate  |
| enterprise1@example.com    | Enterprise@123 | Enterprise |
| staff1@atlass-jobs.ma      | Staff@123      | Staff      |
| admin@atlass-jobs.ma       | Admin@123      | Admin      |

---

## 🎯 Why MongoDB Atlas is Best

✅ **No installation** - Works immediately  
✅ **Free forever** - M0 tier is always free  
✅ **Automatic backups** - Your data is safe  
✅ **Works anywhere** - Access from any computer  
✅ **Easy to reset** - Just drop database and reseed  
✅ **Production ready** - Can upgrade when needed  

---

## 📞 Need Help?

Run diagnostic:
```bash
./diagnose-auth.sh
```

This will tell you exactly what's wrong.

---

**Bottom Line:** Your code is perfect. Just connect to MongoDB and login will work! 🚀
