#!/bin/bash
echo "🚀 Starting TalentID (Reliable Mode)..."

# Start Backend
echo "Starting Backend on Port 5000..."
cd backend
npm start &
BACKEND_PID=$!
cd ..

# Start Frontend
echo "Starting Frontend on Port 3000..."
cd frontend
npm start &
FRONTEND_PID=$!
cd ..

echo "✅ Both servers started!"
echo "FRONTEND: http://localhost:3000"
echo "BACKEND:  http://localhost:5000"
