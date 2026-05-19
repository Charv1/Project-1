#!/bin/bash

echo "===================================="
echo "  InstaCLone - Quick Start Script"
echo "===================================="
echo

echo "[1/4] Starting Backend Server..."
cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt > /dev/null 2>&1

# Start backend server in background
python app.py &
BACKEND_PID=$!

echo "[2/4] Backend started (http://localhost:5000)"
sleep 3

echo "[3/4] Installing Frontend Dependencies..."
cd ../frontend
npm install > /dev/null 2>&1

echo "[4/4] Starting Frontend Server..."

echo
echo "===================================="
echo "Frontend will open at: http://localhost:3000"
echo "Backend is running at: http://localhost:5000"
echo "===================================="
echo

# Start frontend
npm start

# Kill backend when frontend is closed
kill $BACKEND_PID 2>/dev/null
