#!/bin/bash

echo "========================================="
echo "🚀 Installing MongoDB on Your System"
echo "========================================="
echo ""

# Import MongoDB GPG key
echo "Step 1: Importing MongoDB GPG key..."
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
  sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor

# Add MongoDB repository
echo ""
echo "Step 2: Adding MongoDB repository..."
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | \
  sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update package list
echo ""
echo "Step 3: Updating package list..."
sudo apt update

# Install MongoDB
echo ""
echo "Step 4: Installing MongoDB..."
sudo apt install -y mongodb-org

# Start MongoDB
echo ""
echo "Step 5: Starting MongoDB service..."
sudo systemctl start mongod

# Enable MongoDB to start on boot
echo ""
echo "Step 6: Enabling MongoDB to start on boot..."
sudo systemctl enable mongod

# Check status
echo ""
echo "Step 7: Checking MongoDB status..."
sudo systemctl status mongod --no-pager

# Update backend .env
echo ""
echo "Step 8: Updating backend/.env..."
cd backend
sed -i 's|MONGODB_URI=mongodb://root:password@localhost:27017|MONGODB_URI=mongodb://localhost:27017|g' .env

# Test connection
echo ""
echo "Step 9: Testing connection..."
php artisan tinker --execute="
try {
  DB::connection('mongodb')->getMongoDB()->command(['ping' => 1]);
  echo '✅ MongoDB Connected Successfully!' . PHP_EOL;
} catch (Exception \$e) {
  echo '❌ Connection failed: ' . \$e->getMessage() . PHP_EOL;
}
"

# Seed database
echo ""
echo "Step 10: Seeding database..."
php artisan db:seed

echo ""
echo "========================================="
echo "✅ MongoDB Installation Complete!"
echo "========================================="
echo ""
echo "Now restart your backend server:"
echo "  cd backend"
echo "  php artisan serve --host=localhost --port=8001"
echo ""
echo "Then test login at: http://localhost:5174/login"
echo "  Email: candidate1@example.com"
echo "  Password: Candidate@123"
echo ""
