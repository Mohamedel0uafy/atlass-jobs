# 🎯 START HERE - Fix Login & Registration

## ⚡ The Issue
Your login and registration **are not working because MongoDB is not running**.

The authentication code is **100% correct** - it just needs a database to store tokens.

## 🔧 Quick Fix (Pick One)

### Option 1: MongoDB Atlas (Easiest - No Installation) ☁️

**Time: 5 minutes | Cost: FREE**

1. **Create Account**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up (free)

2. **Create Cluster**
   - Click "Build a Database"
   - Choose "M0 FREE"
   - Click "Create"

3. **Setup Access**
   - **Database Access** → Add user with password
   - **Network Access** → Add IP: `0.0.0.0/0`

4. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your password

5. **Update Backend**
   ```bash
   cd backend
   nano .env
   ```
   
   Change this line:
   ```env
   MONGODB_URI=mongodb://root:password@localhost:27017
   ```
   
   To your Atlas connection string:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/atlass_jobs?retryWrites=true&w=majority
   ```

6. **Seed Database**
   ```bash
   php artisan db:seed
   ```

7. **Test**
   ```bash
   cd ..
   ./test-auth-api.sh
   ```

✅ **Done!** Go to http://localhost:5174/login

---

### Option 2: Install MongoDB Locally 💻

**Time: 10 minutes**

```bash
# 1. Install MongoDB
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
  sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor

echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | \
  sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

sudo apt update
sudo apt install -y mongodb-org

# 2. Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# 3. Verify it's running
sudo systemctl status mongod

# 4. Update backend/.env
cd backend
sed -i 's|MONGODB_URI=mongodb://root:password@localhost:27017|MONGODB_URI=mongodb://localhost:27017|g' .env

# 5. Seed database
php artisan db:seed

# 6. Test
cd ..
./test-auth-api.sh
```

✅ **Done!** Go to http://localhost:5174/login

---

### Option 3: Docker (If You Have Docker) 🐳

```bash
# 1. Install docker-compose if needed
sudo apt update
sudo apt install docker-compose

# 2. Add yourself to docker group
sudo usermod -aG docker $USER

# 3. Log out and back in (or run)
newgrp docker

# 4. Start MongoDB
cd backend
docker-compose up -d mongodb redis

# 5. Seed database
php artisan db:seed

# 6. Test
cd ..
./test-auth-api.sh
```

✅ **Done!** Go to http://localhost:5174/login

---

## 🧪 Test It Works

### In Terminal:
```bash
./test-auth-api.sh
```

Should show all green checkmarks ✅

### In Browser:
1. Make sure backend is running:
   ```bash
   cd backend
   php artisan serve --host=localhost --port=8001
   ```

2. Make sure frontend is running:
   ```bash
   cd frontend
   npm run dev
   ```

3. Go to: http://localhost:5174/login

4. Login with:
   - **Email:** `candidate1@example.com`
   - **Password:** `Candidate@123`

5. Should redirect to dashboard ✅

---

## 🎯 Test Accounts

After running `php artisan db:seed`, you'll have these accounts:

| Email                      | Password       | Role       |
|----------------------------|----------------|------------|
| candidate1@example.com     | Candidate@123  | Candidate  |
| candidate2@example.com     | Candidate@123  | Candidate  |
| candidate3@example.com     | Candidate@123  | Candidate  |
| enterprise1@example.com    | Enterprise@123 | Enterprise |
| enterprise2@example.com    | Enterprise@123 | Enterprise |
| staff1@atlass-jobs.ma      | Staff@123      | Staff      |
| admin@atlass-jobs.ma       | Admin@123      | Admin      |

---

## 🆘 Troubleshooting

### "Connection refused" or "No suitable servers found"

MongoDB is not running. Check:

```bash
# For local MongoDB
sudo systemctl status mongod
sudo systemctl start mongod

# For Docker
docker ps | grep mongo
cd backend && docker-compose up -d mongodb

# For Atlas
# Check your connection string in backend/.env
# Verify IP whitelist in Atlas dashboard
```

### "User not found" when logging in

Database is not seeded:

```bash
cd backend
php artisan db:seed
```

### "Invalid token" or "Unauthenticated"

Clear old tokens and try again:

```bash
cd backend
php artisan tinker --execute="\App\Models\PersonalAccessToken::truncate();"
```

### Backend not responding

Start the backend server:

```bash
cd backend
php artisan serve --host=localhost --port=8001
```

### Frontend not loading

Start the frontend server:

```bash
cd frontend
npm run dev
```

---

## 📊 How It Works

```
┌─────────────┐
│   Browser   │
│  (Frontend) │
└──────┬──────┘
       │ 1. Login request
       │    { email, password }
       ↓
┌─────────────┐
│   Laravel   │
│  (Backend)  │
└──────┬──────┘
       │ 2. Validate credentials
       │ 3. Generate token
       │ 4. Hash token (SHA-256)
       ↓
┌─────────────┐
│   MongoDB   │ ← THIS NEEDS TO BE RUNNING!
│  (Database) │
└──────┬──────┘
       │ 5. Store hashed token
       ↓
┌─────────────┐
│   Browser   │
│  (Frontend) │
└─────────────┘
       6. Receive plain token
       7. Store in localStorage
       8. Send with all requests
```

**Without MongoDB running, step 5 fails and the whole process breaks!**

---

## ✅ Success Checklist

- [ ] MongoDB is running
- [ ] Backend can connect to MongoDB
- [ ] Database is seeded (`php artisan db:seed`)
- [ ] Backend server is running (port 8001)
- [ ] Frontend server is running (port 5174)
- [ ] Can login at http://localhost:5174/login
- [ ] Redirects to dashboard after login
- [ ] Token is saved in localStorage

---

## 📚 Additional Resources

- **Quick Fix:** [QUICK_FIX.md](QUICK_FIX.md) - 3-step guide
- **Detailed Guide:** [TOKEN_FIX_GUIDE.md](TOKEN_FIX_GUIDE.md) - Complete instructions
- **Analysis:** [TOKEN_AUTHENTICATION_SUMMARY.md](TOKEN_AUTHENTICATION_SUMMARY.md) - Technical details
- **Diagnostic:** Run `./diagnose-auth.sh` - Check what's wrong
- **Test:** Run `./test-auth-api.sh` - Test authentication

---

## 💡 Recommendation

**Use MongoDB Atlas (Option 1)** - It's the easiest and requires no local installation. You'll be up and running in 5 minutes!

---

## 🚀 After It Works

Once authentication is working, you can:

1. ✅ Browse job offers
2. ✅ Apply to jobs
3. ✅ Complete your profile
4. ✅ Upload CV and video
5. ✅ Track applications
6. ✅ (Enterprise) Post jobs
7. ✅ (Staff) Moderate content
8. ✅ (Admin) Manage platform

---

**Need help?** Run `./diagnose-auth.sh` to see exactly what's wrong!

**Last Updated:** May 24, 2026
