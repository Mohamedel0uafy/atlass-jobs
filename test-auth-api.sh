#!/bin/bash

echo "========================================="
echo "🧪 Testing Atlass-jobs Authentication API"
echo "========================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

API_URL="http://localhost:8001/api/v1"

# Check if backend is running
echo "Checking if backend is running..."
if ! curl -s "$API_URL/jobs" > /dev/null 2>&1; then
    echo -e "${RED}❌ Backend is not running!${NC}"
    echo "Start it with: cd backend && php artisan serve --host=localhost --port=8001"
    exit 1
fi
echo -e "${GREEN}✅ Backend is running${NC}"
echo ""

# Test 1: Registration
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Test 1: Registration"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

RANDOM_EMAIL="test$(date +%s)@example.com"

echo "Creating new user: $RANDOM_EMAIL"
REGISTER_RESPONSE=$(curl -s -X POST "$API_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "{
    \"name\": \"Test User\",
    \"email\": \"$RANDOM_EMAIL\",
    \"password\": \"password123\",
    \"password_confirmation\": \"password123\",
    \"role\": \"candidate\"
  }")

echo "$REGISTER_RESPONSE" | jq . 2>/dev/null || echo "$REGISTER_RESPONSE"

if echo "$REGISTER_RESPONSE" | grep -q "Registration successful"; then
    echo -e "${GREEN}✅ Registration successful!${NC}"
    TOKEN=$(echo "$REGISTER_RESPONSE" | jq -r '.token' 2>/dev/null)
    echo "Token: $TOKEN"
else
    echo -e "${RED}❌ Registration failed!${NC}"
    echo "This usually means MongoDB is not running or not connected."
    exit 1
fi

echo ""

# Test 2: Login with seeded account
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Test 2: Login with Existing Account"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

echo "Logging in as: candidate1@example.com"
LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate1@example.com",
    "password": "Candidate@123"
  }')

echo "$LOGIN_RESPONSE" | jq . 2>/dev/null || echo "$LOGIN_RESPONSE"

if echo "$LOGIN_RESPONSE" | grep -q "Login successful"; then
    echo -e "${GREEN}✅ Login successful!${NC}"
    LOGIN_TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.token' 2>/dev/null)
    echo "Token: $LOGIN_TOKEN"
else
    echo -e "${YELLOW}⚠️  Login failed - user might not exist${NC}"
    echo "Run: cd backend && php artisan db:seed"
    LOGIN_TOKEN=$TOKEN
fi

echo ""

# Test 3: Access protected route
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Test 3: Access Protected Route (/auth/me)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ -n "$LOGIN_TOKEN" ]; then
    echo "Using token: ${LOGIN_TOKEN:0:20}..."
    ME_RESPONSE=$(curl -s "$API_URL/auth/me" \
      -H "Authorization: Bearer $LOGIN_TOKEN")
    
    echo "$ME_RESPONSE" | jq . 2>/dev/null || echo "$ME_RESPONSE"
    
    if echo "$ME_RESPONSE" | grep -q "email"; then
        echo -e "${GREEN}✅ Protected route access successful!${NC}"
    else
        echo -e "${RED}❌ Protected route access failed!${NC}"
    fi
else
    echo -e "${YELLOW}⚠️  No token available to test${NC}"
fi

echo ""

# Test 4: Logout
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Test 4: Logout"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

if [ -n "$LOGIN_TOKEN" ]; then
    LOGOUT_RESPONSE=$(curl -s -X POST "$API_URL/auth/logout" \
      -H "Authorization: Bearer $LOGIN_TOKEN")
    
    echo "$LOGOUT_RESPONSE" | jq . 2>/dev/null || echo "$LOGOUT_RESPONSE"
    
    if echo "$LOGOUT_RESPONSE" | grep -q "Logged out successfully"; then
        echo -e "${GREEN}✅ Logout successful!${NC}"
    else
        echo -e "${RED}❌ Logout failed!${NC}"
    fi
    
    # Try to access protected route again (should fail)
    echo ""
    echo "Verifying token is invalidated..."
    ME_RESPONSE_AFTER=$(curl -s "$API_URL/auth/me" \
      -H "Authorization: Bearer $LOGIN_TOKEN")
    
    if echo "$ME_RESPONSE_AFTER" | grep -q "Invalid token\|Unauthenticated"; then
        echo -e "${GREEN}✅ Token successfully invalidated!${NC}"
    else
        echo -e "${YELLOW}⚠️  Token might still be valid${NC}"
    fi
else
    echo -e "${YELLOW}⚠️  No token available to test${NC}"
fi

echo ""
echo "========================================="
echo "📊 Test Summary"
echo "========================================="
echo ""
echo "If all tests passed, your authentication system is working!"
echo ""
echo "🌐 Test in browser:"
echo "   1. Go to: http://localhost:5174/register"
echo "   2. Create an account"
echo "   3. Should redirect to dashboard"
echo ""
echo "Or login with existing account:"
echo "   Email: candidate1@example.com"
echo "   Password: Candidate@123"
echo ""
echo "========================================="
