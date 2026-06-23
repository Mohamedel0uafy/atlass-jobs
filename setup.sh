#!/bin/bash

# Atlass-Jobs Setup Script
# This script sets up both backend and frontend

set -e  # Exit on error

echo "🚀 Setting up Atlass-Jobs..."
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
check_prerequisites() {
    echo "📋 Checking prerequisites..."
    
    # Check PHP
    if ! command -v php &> /dev/null; then
        echo -e "${RED}❌ PHP is not installed${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ PHP found:${NC} $(php -v | head -n 1)"
    
    # Check Composer
    if ! command -v composer &> /dev/null; then
        echo -e "${RED}❌ Composer is not installed${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ Composer found${NC}"
    
    # Check Node
    if ! command -v node &> /dev/null; then
        echo -e "${RED}❌ Node.js is not installed${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ Node.js found:${NC} $(node -v)"
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        echo -e "${RED}❌ npm is not installed${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ npm found:${NC} $(npm -v)"
    
    echo ""
}

# Setup backend
setup_backend() {
    echo "🔧 Setting up Backend (Laravel)..."
    
    cd backend
    
    # Install composer dependencies
    echo "📦 Installing PHP dependencies..."
    composer install
    
    # Setup .env
    if [ ! -f .env ]; then
        echo "📝 Creating .env file..."
        cp .env.example .env
        php artisan key:generate
    else
        echo -e "${YELLOW}⚠️  .env already exists, skipping${NC}"
    fi
    
    # Setup database
    echo "🗄️  Setting up database..."
    php artisan migrate:fresh --seed
    
    echo -e "${GREEN}✅ Backend setup complete!${NC}"
    echo ""
    
    cd ..
}

# Setup frontend
setup_frontend() {
    echo "🎨 Setting up Frontend (React)..."
    
    cd frontend
    
    # Install npm dependencies
    echo "📦 Installing npm dependencies..."
    npm install
    
    # Setup .env
    if [ ! -f .env ]; then
        echo "📝 Creating .env file..."
        cp .env.example .env
    else
        echo -e "${YELLOW}⚠️  .env already exists, skipping${NC}"
    fi
    
    echo -e "${GREEN}✅ Frontend setup complete!${NC}"
    echo ""
    
    cd ..
}

# Display final instructions
show_instructions() {
    echo ""
    echo "========================================="
    echo "🎉 Setup Complete!"
    echo "========================================="
    echo ""
    echo "To start the application:"
    echo ""
    echo "1️⃣  Start Backend:"
    echo "   cd backend"
    echo "   php artisan serve --host=localhost --port=8000"
    echo ""
    echo "2️⃣  Start Frontend (in a new terminal):"
    echo "   cd frontend"
    echo "   npm run dev"
    echo ""
    echo "3️⃣  Access the application:"
    echo "   Frontend: http://localhost:5173"
    echo "   Backend API: http://localhost:8000/api/v1"
    echo ""
    echo "🔑 Default Credentials:"
    echo "   Admin:      admin@atlass-jobs.ma / Admin@123"
    echo "   Staff:      staff1@atlass-jobs.ma / Staff@123"
    echo "   Candidate:  candidate1@example.com / Candidate@123"
    echo "   Enterprise: enterprise1@example.com / Enterprise@123"
    echo ""
    echo "========================================="
}

# Main execution
main() {
    check_prerequisites
    setup_backend
    setup_frontend
    show_instructions
}

# Run main
main
