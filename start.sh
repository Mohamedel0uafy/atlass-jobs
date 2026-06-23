#!/bin/bash

# Atlass-jobs - Start backend and frontend

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "Starting Atlass-jobs..."

# Start backend
echo "[backend] Starting Laravel on port 8001..."
cd "$ROOT_DIR/backend"
php artisan config:clear --quiet
php artisan serve --port=8001 &
BACKEND_PID=$!

# Wait for backend to be ready
echo "[backend] Waiting for server..."
for i in $(seq 1 15); do
  if curl -s --max-time 1 http://localhost:8001/up > /dev/null 2>&1; then
    echo "[backend] Ready at http://localhost:8001"
    break
  fi
  sleep 1
done

# Start frontend
echo "[frontend] Starting Vite..."
cd "$ROOT_DIR/frontend"
npm run dev &
FRONTEND_PID=$!

echo ""
echo "Both servers running:"
echo "  Backend:  http://localhost:8001"
echo "  Frontend: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop both."

# Stop both on exit
trap "echo 'Stopping...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM

wait
