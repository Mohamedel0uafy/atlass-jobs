#!/bin/bash

echo "🚀 Starting Atlass-jobs Frontend..."
echo ""

# Navigate to frontend directory
cd frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start development server
echo ""
echo "✅ Starting Vite dev server"
echo "🌐 Frontend will be available at http://localhost:5174"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
