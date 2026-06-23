# Troubleshooting Guide - Connection Issues

## Error: ERR_CONNECTION_REFUSED on port 8001

This error means the frontend cannot connect to the backend server.

### Quick Fix Steps

#### 1. Check if Backend is Running

```bash
# Check if Laravel server is running
ps aux | grep "php artisan serve"

# Or check if port 8001 is in use
netstat -tuln | grep 8001
```

#### 2. Start Backend Server

```bash
# Option A: Use the startup script
./start-backend.sh

# Option B: Manual start
cd backend
php artisan serve --host=0.0.0.0 --port=8001
```

You should see:
```
INFO  Server running on [http://0.0.0.0:8001].
Press Ctrl+C to stop the server
```

#### 3. Verify Backend is Responding

```bash
# Test the API
curl http://localhost:8001/api/v1/jobs

# Should return JSON with job listings
```

#### 4. Check Frontend Configuration

Verify `frontend/.env` has the correct API URL:
```env
VITE_API_URL=http://localhost:8001/api/v1
```

#### 5. Restart Frontend

```bash
# Stop the frontend (Ctrl+C in the terminal)
# Then restart

# Option A: Use the startup script
./start-frontend.sh

# Option B: Manual start
cd frontend
npm run dev
```

### Common Issues and Solutions

#### Issue 1: Backend Not Starting

**Symptom**: `php artisan serve` fails or exits immediately

**Solutions**:
```bash
# Clear cache
cd backend
php artisan config:clear
php artisan cache:clear

# Check for errors
php artisan serve --host=0.0.0.0 --port=8001
```

#### Issue 2: MongoDB Not Running

**Symptom**: Backend starts but API returns 500 errors

**Solutions**:
```bash
# Check MongoDB status
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod

# Enable MongoDB to start on boot
sudo systemctl enable mongod
```

#### Issue 3: Port 8001 Already in Use

**Symptom**: "Address already in use" error

**Solutions**:
```bash
# Find process using port 8001
lsof -ti:8001

# Kill the process (replace PID with actual process ID)
kill -9 <PID>

# Or use a different port
php artisan serve --host=0.0.0.0 --port=8002

# Then update frontend/.env
VITE_API_URL=http://localhost:8002/api/v1
```

#### Issue 4: CORS Errors

**Symptom**: Backend running but browser shows CORS errors

**Solution**: Already configured in `backend/config/cors.php`

If still having issues:
```bash
cd backend
php artisan config:clear
php artisan cache:clear
```

#### Issue 5: Frontend Can't Connect

**Symptom**: ERR_CONNECTION_REFUSED in browser console

**Checklist**:
1. ✅ Backend is running on port 8001
2. ✅ Frontend `.env` has correct API URL
3. ✅ Frontend dev server is running
4. ✅ No firewall blocking localhost connections

**Test Connection**:
```bash
# From your terminal
curl http://localhost:8001/api/v1/jobs

# Should return JSON data
```

### Step-by-Step Startup Process

#### Terminal 1 - Backend
```bash
cd ~/Downloads/project\ atlass\ jobs
./start-backend.sh

# Or manually:
cd backend
php artisan serve --host=0.0.0.0 --port=8001
```

Wait for: `Server running on [http://0.0.0.0:8001]`

#### Terminal 2 - Frontend
```bash
cd ~/Downloads/project\ atlass\ jobs
./start-frontend.sh

# Or manually:
cd frontend
npm run dev
```

Wait for: `Local: http://localhost:5174/`

#### Terminal 3 - Test
```bash
# Test backend
curl http://localhost:8001/api/v1/jobs

# Should return job listings
```

### Verify Everything is Working

1. **Backend Health Check**:
   ```bash
   curl http://localhost:8001/api/v1/jobs
   ```
   Should return JSON with jobs

2. **Frontend Access**:
   Open browser: http://localhost:5174
   
3. **Login Test**:
   - Go to http://localhost:5174/login
   - Email: `candidate1@example.com`
   - Password: `Candidate@123`
   - Should successfully log in

### Still Having Issues?

#### Check Logs

**Backend Logs**:
```bash
cd backend
tail -f storage/logs/laravel.log
```

**Browser Console**:
- Open browser DevTools (F12)
- Check Console tab for errors
- Check Network tab for failed requests

#### Reset Everything

```bash
# Stop all servers (Ctrl+C in each terminal)

# Backend reset
cd backend
php artisan config:clear
php artisan cache:clear
php artisan serve --host=0.0.0.0 --port=8001

# Frontend reset (in new terminal)
cd frontend
rm -rf node_modules/.vite
npm run dev
```

### Environment Checklist

- [ ] MongoDB is running
- [ ] Backend server is running on port 8001
- [ ] Frontend server is running on port 5174
- [ ] `frontend/.env` has `VITE_API_URL=http://localhost:8001/api/v1`
- [ ] No firewall blocking localhost
- [ ] Browser can access http://localhost:8001/api/v1/jobs

### Quick Test Script

Save as `test-connection.sh`:
```bash
#!/bin/bash

echo "🔍 Testing Atlass-jobs Connection..."
echo ""

# Test MongoDB
echo "1. MongoDB:"
if pgrep -x "mongod" > /dev/null; then
    echo "   ✅ Running"
else
    echo "   ❌ Not running"
fi

# Test Backend
echo "2. Backend (port 8001):"
if curl -s http://localhost:8001/api/v1/jobs > /dev/null; then
    echo "   ✅ Responding"
else
    echo "   ❌ Not responding"
fi

# Test Frontend
echo "3. Frontend (port 5174):"
if curl -s http://localhost:5174 > /dev/null; then
    echo "   ✅ Responding"
else
    echo "   ❌ Not responding"
fi

echo ""
echo "Done!"
```

Run with: `chmod +x test-connection.sh && ./test-connection.sh`
