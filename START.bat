@echo off
echo ====================================
echo   InstaCLone - Quick Start Script
echo ====================================
echo.

echo [1/4] Starting Backend Server...
cd backend
python -m venv venv >nul 2>&1
call venv\Scripts\activate.bat
pip install -r requirements.txt >nul 2>&1
start cmd /k python app.py

echo [2/4] Backend started in new window (http://localhost:5000)
timeout /t 3 /nobreak

echo [3/4] Installing Frontend Dependencies...
cd ..\frontend
call npm install

echo [4/4] Starting Frontend Server...
start cmd /k npm start

echo.
echo ====================================
echo Frontend will open at: http://localhost:3000
echo Backend is running at: http://localhost:5000
echo ====================================
echo.
echo The app is starting... Please wait for all windows to load.
echo.
pause
