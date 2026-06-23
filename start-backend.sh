#!/bin/bash

echo "🚀 Starting Atlass-jobs Backend Server..."
echo ""

# Navigate to backend directory
cd backend

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running!"
    echo "Please start MongoDB first:"
    echo "  sudo systemctl start mongod"
    echo ""
    exit 1
fi

# Clear cache
echo "🧹 Clearing cache..."
php artisan config:clear
php artisan cache:clear

# Start server
echo ""
echo "✅ Starting Laravel server on http://localhost:8001"
echo "📡 API available at http://localhost:8001/api/v1"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

php artisan serve --host=0.0.0.0 --port=8001
