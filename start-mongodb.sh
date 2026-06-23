#!/bin/bash

echo "========================================="
echo "🚀 Starting MongoDB for Atlass-jobs"
echo "========================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if Docker is available
if command -v docker &> /dev/null; then
    echo -e "${BLUE}📦 Docker found. Attempting to start MongoDB with Docker...${NC}"
    echo ""
    
    cd backend
    
    # Try to start MongoDB container
    echo "Starting MongoDB container..."
    docker-compose up -d mongodb 2>&1
    
    if [ $? -eq 0 ]; then
        echo ""
        echo -e "${GREEN}✅ MongoDB started successfully with Docker!${NC}"
        echo ""
        echo "Waiting for MongoDB to be ready..."
        sleep 5
        
        # Test connection
        echo "Testing connection..."
        php artisan tinker --execute="try { DB::connection('mongodb')->getMongoDB()->command(['ping' => 1]); echo 'Connection successful!'; } catch (Exception \$e) { echo 'Connection failed: ' . \$e->getMessage(); }" 2>&1 | grep -E "Connection|failed"
        
        echo ""
        echo -e "${GREEN}✅ MongoDB is ready!${NC}"
        echo ""
        echo "Next steps:"
        echo "  1. Seed the database: cd backend && php artisan db:seed"
        echo "  2. Test authentication at: http://localhost:5174/login"
        exit 0
    else
        echo -e "${YELLOW}⚠️  Docker command failed. Trying alternative methods...${NC}"
        cd ..
    fi
else
    echo -e "${YELLOW}⚠️  Docker not found or not accessible${NC}"
fi

# Check if MongoDB is installed locally
if command -v mongod &> /dev/null; then
    echo ""
    echo -e "${BLUE}💻 MongoDB found locally. Attempting to start...${NC}"
    
    # Try to start MongoDB service
    if command -v systemctl &> /dev/null; then
        echo "Starting MongoDB service..."
        sudo systemctl start mongod
        
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✅ MongoDB service started!${NC}"
            
            # Update .env for local MongoDB
            echo ""
            echo "Updating backend/.env for local MongoDB..."
            cd backend
            sed -i 's|MONGODB_URI=mongodb://root:password@localhost:27017|MONGODB_URI=mongodb://localhost:27017|g' .env
            
            echo "Testing connection..."
            php artisan tinker --execute="try { DB::connection('mongodb')->getMongoDB()->command(['ping' => 1]); echo 'Connection successful!'; } catch (Exception \$e) { echo 'Connection failed: ' . \$e->getMessage(); }" 2>&1 | grep -E "Connection|failed"
            
            echo ""
            echo -e "${GREEN}✅ MongoDB is ready!${NC}"
            echo ""
            echo "Next steps:"
            echo "  1. Seed the database: cd backend && php artisan db:seed"
            echo "  2. Test authentication at: http://localhost:5174/login"
            exit 0
        fi
    fi
fi

# If we get here, nothing worked
echo ""
echo -e "${RED}❌ Could not start MongoDB automatically${NC}"
echo ""
echo -e "${YELLOW}📖 Manual Setup Required${NC}"
echo ""
echo "Choose one of these options:"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Option 1: Install Docker (Recommended)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  sudo apt update"
echo "  sudo apt install docker.io docker-compose"
echo "  sudo systemctl start docker"
echo "  sudo usermod -aG docker \$USER"
echo "  # Log out and back in, then run this script again"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Option 2: Install MongoDB Locally"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  # Import MongoDB GPG key"
echo "  curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \\"
echo "    sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor"
echo ""
echo "  # Add repository"
echo "  echo \"deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse\" | \\"
echo "    sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list"
echo ""
echo "  # Install"
echo "  sudo apt update"
echo "  sudo apt install -y mongodb-org"
echo "  sudo systemctl start mongod"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Option 3: Use MongoDB Atlas (Cloud - Free)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  1. Go to: https://www.mongodb.com/cloud/atlas/register"
echo "  2. Create free M0 cluster"
echo "  3. Get connection string"
echo "  4. Update backend/.env:"
echo "     MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/atlass_jobs"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📖 For detailed instructions, see: TOKEN_FIX_GUIDE.md"
echo ""
