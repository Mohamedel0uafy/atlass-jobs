#!/bin/bash

echo "========================================="
echo "🔍 Atlass-jobs Authentication Diagnostics"
echo "========================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check MongoDB
echo "1️⃣  Checking MongoDB..."
if docker ps | grep -q mongo; then
    echo -e "${GREEN}✅ MongoDB is running (Docker)${NC}"
    MONGO_RUNNING=true
elif systemctl is-active --quiet mongod 2>/dev/null; then
    echo -e "${GREEN}✅ MongoDB is running (Local)${NC}"
    MONGO_RUNNING=true
elif pgrep -x mongod > /dev/null; then
    echo -e "${GREEN}✅ MongoDB is running (Process)${NC}"
    MONGO_RUNNING=true
else
    echo -e "${RED}❌ MongoDB is NOT running${NC}"
    echo -e "${YELLOW}   This is the main issue! Start MongoDB first.${NC}"
    MONGO_RUNNING=false
fi
echo ""

# Check Backend
echo "2️⃣  Checking Backend Server..."
if curl -s http://localhost:8001/api/v1/jobs > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Backend is running on port 8001${NC}"
    BACKEND_RUNNING=true
else
    echo -e "${RED}❌ Backend is NOT running${NC}"
    echo -e "${YELLOW}   Start with: cd backend && php artisan serve --host=localhost --port=8001${NC}"
    BACKEND_RUNNING=false
fi
echo ""

# Check Frontend
echo "3️⃣  Checking Frontend Server..."
if curl -s http://localhost:5174 > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Frontend is running on port 5174${NC}"
    FRONTEND_RUNNING=true
else
    echo -e "${RED}❌ Frontend is NOT running${NC}"
    echo -e "${YELLOW}   Start with: cd frontend && npm run dev${NC}"
    FRONTEND_RUNNING=false
fi
echo ""

# Test MongoDB connection from Laravel
if [ "$MONGO_RUNNING" = true ] && [ "$BACKEND_RUNNING" = true ]; then
    echo "4️⃣  Testing MongoDB Connection from Laravel..."
    cd backend
    RESULT=$(php artisan tinker --execute="try { echo DB::connection('mongodb')->getMongoDB()->command(['ping' => 1])->toArray()[0]->ok ? 'CONNECTED' : 'FAILED'; } catch (Exception \$e) { echo 'ERROR: ' . \$e->getMessage(); }" 2>&1)
    
    if echo "$RESULT" | grep -q "CONNECTED"; then
        echo -e "${GREEN}✅ Laravel can connect to MongoDB${NC}"
        
        # Check database content
        echo ""
        echo "5️⃣  Checking Database Content..."
        php artisan tinker --execute="
        echo 'Users: ' . \App\Models\User::count() . PHP_EOL;
        echo 'Tokens: ' . \App\Models\PersonalAccessToken::count() . PHP_EOL;
        echo 'Job Offers: ' . \App\Models\JobOffer::count() . PHP_EOL;
        echo 'Categories: ' . \App\Models\Category::count() . PHP_EOL;
        " 2>&1 | grep -E "Users:|Tokens:|Job Offers:|Categories:"
        
        USER_COUNT=$(php artisan tinker --execute="echo \App\Models\User::count();" 2>&1 | tail -1)
        
        if [ "$USER_COUNT" -eq 0 ] 2>/dev/null; then
            echo -e "${YELLOW}⚠️  Database is empty. Run: php artisan db:seed${NC}"
        else
            echo -e "${GREEN}✅ Database has data${NC}"
        fi
    else
        echo -e "${RED}❌ Laravel cannot connect to MongoDB${NC}"
        echo -e "${YELLOW}   Error: $RESULT${NC}"
        echo -e "${YELLOW}   Check MONGODB_URI in backend/.env${NC}"
    fi
    cd ..
else
    echo "4️⃣  Skipping MongoDB connection test (prerequisites not met)"
fi

echo ""
echo "========================================="
echo "📋 Summary"
echo "========================================="

if [ "$MONGO_RUNNING" = true ] && [ "$BACKEND_RUNNING" = true ] && [ "$FRONTEND_RUNNING" = true ]; then
    echo -e "${GREEN}✅ All services are running!${NC}"
    echo ""
    echo "🧪 Test authentication:"
    echo "   1. Go to http://localhost:5174/register"
    echo "   2. Create an account"
    echo "   3. Should redirect to dashboard"
    echo ""
    echo "Or use existing account:"
    echo "   Email: candidate1@example.com"
    echo "   Password: Candidate@123"
else
    echo -e "${RED}❌ Some services are not running${NC}"
    echo ""
    echo "🔧 Quick Fix:"
    
    if [ "$MONGO_RUNNING" = false ]; then
        echo "   1. Start MongoDB:"
        echo "      cd backend && docker-compose up -d mongodb"
        echo "      OR: sudo systemctl start mongod"
    fi
    
    if [ "$BACKEND_RUNNING" = false ]; then
        echo "   2. Start Backend:"
        echo "      cd backend && php artisan serve --host=localhost --port=8001"
    fi
    
    if [ "$FRONTEND_RUNNING" = false ]; then
        echo "   3. Start Frontend:"
        echo "      cd frontend && npm run dev"
    fi
fi

echo ""
echo "📖 For detailed fix guide, see: TOKEN_FIX_GUIDE.md"
echo "========================================="
