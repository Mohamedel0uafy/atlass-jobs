# 🚀 Quick Fix - Get Authentication Working in 3 Steps

## The Problem
Login and registration fail because **MongoDB is not running**.

## The Solution (Choose One)

### 🐳 Option A: Docker (Recommended - 2 minutes)

```bash
# 1. Start MongoDB
cd backend
docker-compose up -d mongodb redis

# 2. Seed database
php artisan db:seed

# 3. Test
cd ..
./test-auth-api.sh
```

**Done!** Go to http://localhost:5174/login

---

### 💻 Option B: Local MongoDB (5 minutes)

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

# 3. Update backend/.env
cd backend
sed -i 's|MONGODB_URI=mongodb://root:password@localhost:27017|MONGODB_URI=mongodb://localhost:27017|g' .env

# 4. Seed database
php artisan db:seed

# 5. Test
cd ..
./test-auth-api.sh
```

**Done!** Go to http://localhost:5174/login

---

### ☁️ Option C: MongoDB Atlas (Cloud - 10 minutes)

```bash
# 1. Create free account at:
#    https://www.mongodb.com/cloud/atlas/register

# 2. Create M0 Free cluster

# 3. Get connection string from Atlas dashboard

# 4. Update backend/.env
cd backend
nano .env
# Change MONGODB_URI to your Atlas connection string:
# MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/atlass_jobs

# 5. Seed database
php artisan db:seed

# 6. Test
cd ..
./test-auth-api.sh
```

**Done!** Go to http://localhost:5174/login

---

## ✅ Verify It's Working

### Test with cURL:
```bash
curl -X POST http://localhost:8001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate1@example.com",
    "password": "Candidate@123"
  }'
```

**Expected:** JSON response with `"message": "Login successful."` and a token

### Test in Browser:
1. Go to http://localhost:5174/login
2. Email: `candidate1@example.com`
3. Password: `Candidate@123`
4. Click "Sign In"
5. **Should redirect to dashboard** ✅

---

## 🆘 Still Not Working?

### Run Diagnostic:
```bash
./diagnose-auth.sh
```

This will tell you exactly what's wrong.

### Common Issues:

**"MongoDB not running"**
```bash
# Docker
docker ps | grep mongo
docker-compose up -d mongodb

# Local
sudo systemctl status mongod
sudo systemctl start mongod
```

**"Backend not running"**
```bash
cd backend
php artisan serve --host=localhost --port=8001
```

**"User not found"**
```bash
cd backend
php artisan db:seed
```

---

## 📖 Need More Help?

- **Detailed Guide:** [TOKEN_FIX_GUIDE.md](TOKEN_FIX_GUIDE.md)
- **Full Analysis:** [TOKEN_AUTHENTICATION_SUMMARY.md](TOKEN_AUTHENTICATION_SUMMARY.md)
- **Test Scripts:** Run `./diagnose-auth.sh` or `./test-auth-api.sh`

---

## 🎯 Test Accounts (After Seeding)

| Email                      | Password       | Role       |
|----------------------------|----------------|------------|
| candidate1@example.com     | Candidate@123  | Candidate  |
| enterprise1@example.com    | Enterprise@123 | Enterprise |
| staff1@atlass-jobs.ma      | Staff@123      | Staff      |
| admin@atlass-jobs.ma       | Admin@123      | Admin      |

---

**That's it!** Just start MongoDB and you're good to go. 🚀
