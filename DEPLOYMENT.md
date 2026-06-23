# 🚀 Deployment Guide

## Production Deployment Checklist

### Pre-Deployment

- [ ] Update `.env` files with production values
- [ ] Set `APP_ENV=production`
- [ ] Set `APP_DEBUG=false`
- [ ] Configure production database (MongoDB recommended)
- [ ] Set up Redis for queues and caching
- [ ] Configure email service (SMTP, Mailgun, etc.)
- [ ] Set up file storage (AWS S3, DigitalOcean Spaces)
- [ ] Configure Pusher for real-time features
- [ ] Set strong `APP_KEY` and database passwords
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS for production domain

### Backend Deployment

```bash
# On production server
cd backend

# Install dependencies (production only)
composer install --optimize-autoloader --no-dev

# Cache configuration
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Run migrations
php artisan migrate --force

# Link storage
php artisan storage:link

# Set permissions
chmod -R 755 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache

# Start queue worker (use supervisor in production)
php artisan queue:work --daemon
```

### Frontend Deployment

```bash
cd frontend

# Build for production
npm run build

# The dist/ folder contains static files
# Deploy to: Netlify, Vercel, AWS S3, or any static host
```

## Hosting Options

### Option 1: Traditional VPS (DigitalOcean, Linode)

**Backend:**
- Use Nginx as web server
- PHP-FPM for PHP processing
- Supervisor for queue workers
- Redis for cache/sessions

**Frontend:**
- Serve built files via Nginx
- Or use CDN (Cloudflare)

### Option 2: Platform as a Service

**Backend:**
- Laravel Forge
- Heroku
- Platform.sh

**Frontend:**
- Netlify (recommended)
- Vercel
- AWS Amplify

### Option 3: Docker

```bash
docker-compose -f docker-compose.prod.yml up -d
```

## Environment Variables

### Backend (.env.production)

```env
APP_NAME=Atlass-Jobs
APP_ENV=production
APP_DEBUG=false
APP_URL=https://api.atlass-jobs.ma

# Database
DB_CONNECTION=mongodb
DB_HOST=your-mongodb-host
DB_PORT=27017
DB_DATABASE=atlass_jobs
DB_USERNAME=your-username
DB_PASSWORD=your-strong-password

# Redis
REDIS_HOST=your-redis-host
REDIS_PASSWORD=your-redis-password
REDIS_PORT=6379

# Mail
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailgun.org
MAIL_PORT=587
MAIL_USERNAME=your-username
MAIL_PASSWORD=your-password

# AWS S3 (for file uploads)
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_DEFAULT_REGION=eu-west-1
AWS_BUCKET=atlass-jobs-files

# Sanctum
SANCTUM_STATEFUL_DOMAINS=atlass-jobs.ma,www.atlass-jobs.ma
SESSION_DOMAIN=.atlass-jobs.ma

# Pusher
PUSHER_APP_ID=your-app-id
PUSHER_APP_KEY=your-app-key
PUSHER_APP_SECRET=your-app-secret
PUSHER_APP_CLUSTER=eu
```

### Frontend (.env.production)

```env
VITE_API_URL=https://api.atlass-jobs.ma/api/v1
VITE_APP_NAME=Atlass-Jobs
VITE_PUSHER_APP_KEY=your-app-key
VITE_PUSHER_APP_CLUSTER=eu
```

## Nginx Configuration

### Backend API

```nginx
server {
    listen 80;
    server_name api.atlass-jobs.ma;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name api.atlass-jobs.ma;
    root /var/www/atlass-jobs/backend/public;

    ssl_certificate /etc/letsencrypt/live/api.atlass-jobs.ma/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.atlass-jobs.ma/privkey.pem;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.3-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

### Frontend

```nginx
server {
    listen 80;
    server_name atlass-jobs.ma www.atlass-jobs.ma;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name atlass-jobs.ma www.atlass-jobs.ma;
    root /var/www/atlass-jobs/frontend/dist;

    ssl_certificate /etc/letsencrypt/live/atlass-jobs.ma/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/atlass-jobs.ma/privkey.pem;

    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## Monitoring

- Set up error tracking (Sentry, Bugsnag)
- Configure uptime monitoring (UptimeRobot, Pingdom)
- Set up log aggregation (Papertrail, Loggly)
- Monitor server resources (New Relic, DataDog)

## Backup Strategy

```bash
# Database backup (daily cron)
0 2 * * * mongodump --uri="mongodb://user:pass@host/db" --out=/backups/$(date +\%Y-\%m-\%d)

# File backup (daily)
0 3 * * * rsync -avz /var/www/atlass-jobs/backend/storage /backups/files/
```

## Security

- Keep dependencies updated
- Use strong passwords
- Enable firewall (ufw)
- Regular security audits
- Monitor failed login attempts
- Use HTTPS everywhere
- Enable security headers

## Performance Optimization

- Use Redis for caching
- Enable OPcache for PHP
- Use CDN for static assets
- Optimize images
- Enable gzip compression
- Use HTTP/2
- Lazy load components

## Scaling

- Use load balancer (HAProxy, AWS ALB)
- Separate database server
- Redis cluster for sessions
- Queue workers on separate instances
- Use CDN for frontend assets
- Database replication
