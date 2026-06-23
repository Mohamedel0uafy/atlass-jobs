#!/bin/bash

echo "🔍 Testing Atlass-jobs Connection..."
echo ""

# Test MongoDB
echo "1. MongoDB:"
if pgrep -x "mongod" > /dev/null; then
    echo "   ✅ Running"
else
    echo "   ❌ Not running - Start with: sudo systemctl start mongod"
fi

# Test Backend
echo "2. Backend (port 8001):"
if curl -s http://localhost:8001/api/v1/jobs > /dev/null 2>&1; then
    echo "   ✅ Responding"
    JOBS_COUNT=$(curl -s http://localhost:8001/api/v1/jobs | grep -o '"id"' | wc -l)
    echo "   📊 $JOBS_COUNT jobs available"
else
    echo "   ❌ Not responding - Start with: cd backend && php artisan serve --port=8001"
fi

# Test Frontend
echo "3. Frontend (port 5174):"
if curl -s http://localhost:5174 > /dev/null 2>&1; then
    echo "   ✅ Responding"
else
    echo "   ❌ Not responding - Start with: cd frontend && npm run dev"
fi

echo ""
echo "✨ Test complete!"
