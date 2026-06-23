#!/bin/bash

echo "🔍 Checking backend server..."

if curl -s http://localhost:8001/api/v1/jobs > /dev/null 2>&1; then
    echo "✅ Backend is running on port 8001"
    echo "📊 Jobs available: $(curl -s http://localhost:8001/api/v1/jobs | jq '.data | length')"
else
    echo "❌ Backend is NOT running on port 8001"
    echo ""
    echo "To start the backend, run:"
    echo "  cd backend"
    echo "  php artisan serve --host=0.0.0.0 --port=8001"
fi
