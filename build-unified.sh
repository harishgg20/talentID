#!/bin/bash

echo "🚀 Building TalentID Unified Application..."

# 1. Build Frontend
echo "📦 Building Frontend (Static Export)..."
cd frontend
# Check for missing dependencies first just in case
if [ ! -d "node_modules" ]; then
    npm install
fi
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Frontend build failed!"
    exit 1
fi
cd ..

# 2. Build Backend
echo "⚙️ Building Backend..."
cd backend
if [ ! -d "node_modules" ]; then
    npm install
fi
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Backend build failed!"
    exit 1
fi
cd ..

echo "✅ Build Complete!"
echo "👉 To start the unified server: cd backend && npm start"
