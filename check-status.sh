#!/bin/bash

echo "🔍 Atlass-jobs Status Check"
echo "=============================="
echo ""

# Check Frontend
echo "📱 Frontend:"
if curl -s http://localhost:5174 > /dev/null 2>&1; then
    echo "   ✅ Running on http://localhost:5174"
else
    echo "   ❌ Not running"
fi
echo ""

# Check Backend
echo "🔧 Backend:"
if curl -s http://localhost:8001/up > /dev/null 2>&1; then
    echo "   ✅ Running on http://localhost:8001"
else
    echo "   ❌ Not running"
fi
echo ""

# Check MongoDB
echo "🗄️  MongoDB:"
if sudo docker ps | grep -q mongodb; then
    echo "   ✅ Running (Docker container)"
    DOCS=$(sudo docker exec mongodb mongosh -u root -p password --authenticationDatabase admin atlass_jobs --quiet --eval "db.users.countDocuments()" 2>/dev/null || echo "0")
    if [ "$DOCS" != "0" ]; then
        echo "   📊 Database: atlass_jobs ($DOCS users)"
    fi
else
    echo "   ❌ Not running"
    echo "      Start with: sudo docker start mongodb"
    echo "      Or create: sudo docker run -d --name mongodb -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=root -e MONGO_INITDB_ROOT_PASSWORD=password mongo:7"
fi
echo ""

# Check Docker
echo "🐳 Docker:"
if command -v docker &> /dev/null; then
    if docker ps > /dev/null 2>&1; then
        echo "   ✅ Running"
        CONTAINERS=$(docker ps --format "{{.Names}}" | grep -E "mongodb|redis" | wc -l)
        if [ $CONTAINERS -gt 0 ]; then
            echo "   📦 Active containers:"
            docker ps --format "      - {{.Names}} ({{.Status}})" | grep -E "mongodb|redis"
        fi
    else
        echo "   ⚠️  Installed but daemon not running"
        echo "      Start with: sudo systemctl start docker"
    fi
else
    echo "   ❌ Not installed"
fi
echo ""

echo "=============================="
echo "📚 Quick Commands:"
echo ""
echo "Start Frontend:  cd frontend && npm run dev"
echo "Start Backend:   cd backend && php artisan serve --host=localhost --port=8001"
echo "Start MongoDB:   sudo docker start mongodb"
echo "Start Docker:    sudo systemctl start docker"
echo "Run Seeder:      cd backend && php artisan db:seed"
echo ""
echo "📖 Documentation:"
echo "   - SETUP_GUIDE.md"
echo "   - CORS_FIX.md"
echo "   - QUICK_REFERENCE.md"
