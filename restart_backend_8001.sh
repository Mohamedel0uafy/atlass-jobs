#!/bin/bash
# Kill existing php artisan serve
pkill -f "php artisan serve"
sleep 1

# Start on port 8001
cd backend
php artisan serve --host=localhost --port=8001 &
echo "Backend restarted on port 8001"
