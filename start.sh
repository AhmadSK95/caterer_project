#!/bin/bash

echo "🚀 Starting Caterer Connect Full Stack Application..."
echo "======================================================"
echo ""
echo "🔧 Backend API will run on: http://localhost:3001"
echo "⚛️  React Frontend will run on: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# Install concurrently if not present
if ! npm list -g concurrently &>/dev/null; then
    echo "📦 Installing concurrently..."
    npm install concurrently
fi

# Start both servers concurrently
npm run dev