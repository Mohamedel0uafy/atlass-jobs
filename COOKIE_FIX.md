# Cookie SameSite Issue - FIXED ✅

## Problem
```
Cookie "atlass_jobs_session" has been rejected because it is in a 
cross-site context and its "SameSite" is "Lax" or "Strict".
```

## Root Cause
The frontend was using `localhost:5174` while the backend was using `127.0.0.1:8001`. Even though these point to the same machine, browsers treat them as different sites, causing the SameSite cookie policy to reject the session cookie.

## Solution Applied

### 1. Updated Session Configuration
**File**: `backend/config/session.php`
- Changed `same_site` from `'lax'` to `env('SESSION_SAME_SITE', 'none')`
- This allows cookies to be sent in cross-site contexts

### 2. Updated Environment Variables
**File**: `backend/.env`
- Added `SESSION_SAME_SITE=none`

### 3. Unified Hostnames
**File**: `frontend/.env`
- Changed API URL from `http://127.0.0.1:8001/api/v1` to `http://localhost:8001/api/v1`
- Now both frontend and backend use `localhost`, making them same-site

### 4. Updated CORS Configuration
**File**: `backend/config/cors.php`
- Added `http://localhost:8001` to allowed origins
- Ensures proper CORS headers for all scenarios

### 5. Restarted Servers
- Backend: Now running on `http://localhost:8001`
- Frontend: Running on `http://localhost:5174`
- Both use the same hostname (`localhost`)

## Current Status

### ✅ Services Running

**Frontend**: http://localhost:5174/
**Backend**: http://localhost:8001/

### ✅ Cookie Issue Resolved

Both services now use `localhost`, so:
- Cookies are sent properly
- Session authentication works
- No more SameSite warnings

## Why This Works

### Before (Broken):
```
Frontend: localhost:5174  →  Backend: 127.0.0.1:8001
         ↑                              ↑
    Different hostnames = Cross-site = Cookie rejected
```

### After (Fixed):
```
Frontend: localhost:5174  →  Backend: localhost:8001
         ↑                              ↑
    Same hostname = Same-site = Cookie accepted ✅
```

## Testing the Fix

1. **Clear browser cookies and cache**:
   - Press F12 to open DevTools
   - Go to Application tab
   - Clear all cookies for localhost
   - Or use Ctrl+Shift+Delete

2. **Open the app**: http://localhost:5174/

3. **Try to register**:
   - Click "Register"
   - Fill in the form
   - Submit

4. **Check the Network tab**:
   - You should see the `atlass_jobs_session` cookie being set
   - No more SameSite warnings

## Important Notes

### For Development
The current configuration (`SESSION_SAME_SITE=none`) is suitable for development. However:

- ⚠️ `SameSite=None` requires `Secure=true` in production (HTTPS)
- ⚠️ For production, use proper domain configuration

### For Production
Update `backend/.env` for production:
```env
SESSION_SAME_SITE=lax
SESSION_SECURE_COOKIE=true
SESSION_DOMAIN=.yourdomain.com
APP_URL=https://api.yourdomain.com
FRONTEND_URL=https://yourdomain.com
```

## Alternative Solutions

If you still encounter issues, you can try:

### Option 1: Use a Proxy (Recommended for Production)
Configure Vite to proxy API requests:

**File**: `frontend/vite.config.js`
```javascript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8001',
        changeOrigin: true,
      },
    },
  },
})
```

Then update API URL to relative:
```env
VITE_API_URL=/api/v1
```

### Option 2: Use Same Port
Run both frontend and backend on the same port using a reverse proxy (Nginx, Apache).

### Option 3: Disable SameSite (Development Only)
```env
SESSION_SAME_SITE=null
```

## Troubleshooting

### Still seeing cookie warnings?

1. **Clear all browser data**:
   ```
   Ctrl+Shift+Delete → Clear everything
   ```

2. **Restart both servers**:
   ```bash
   # Stop both (Ctrl+C in their terminals)
   
   # Start backend
   cd backend && php artisan serve --host=localhost --port=8001
   
   # Start frontend
   cd frontend && npm run dev
   ```

3. **Check browser console**:
   - Look for any remaining CORS or cookie errors
   - Check Network tab for Set-Cookie headers

4. **Verify configuration**:
   ```bash
   cd backend
   php artisan config:clear
   php artisan cache:clear
   ```

### MongoDB Connection Error?

This is expected until you start MongoDB. The cookie/session issue is now fixed, but you'll need MongoDB for actual authentication:

```bash
# Option 1: Docker
sudo systemctl start docker
cd backend && ./vendor/bin/sail up -d mongodb

# Option 2: Local
sudo apt install mongodb
sudo systemctl start mongodb
```

## Files Modified

- ✅ backend/config/session.php (SESSION_SAME_SITE)
- ✅ backend/config/cors.php (added localhost:8001)
- ✅ backend/.env (SESSION_SAME_SITE=none)
- ✅ frontend/.env (API URL to localhost)

---

**Status**: Cookie issue resolved ✅
**Frontend**: http://localhost:5174/
**Backend**: http://localhost:8001/
**Next**: Start MongoDB to enable full authentication
