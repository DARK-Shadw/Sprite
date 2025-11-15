@echo off
REM Pixel Art Sprite Editor - Quick Start Script for Windows

echo 🎮 Starting Pixel Art Sprite Editor...
echo.

REM Check if backend virtual environment exists
if not exist "backend\venv\" (
    echo Creating Python virtual environment...
    cd backend
    python -m venv venv
    cd ..
)

REM Start backend
echo Starting Backend (FastAPI)...
cd backend
call venv\Scripts\activate
pip install -q -r requirements.txt
start /B python -m app.main
cd ..

REM Wait for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend
echo Starting Frontend (React)...
cd frontend
start /B npm run dev
cd ..

echo.
echo ✨ Application started!
echo.
echo 📍 Frontend: http://localhost:3000
echo 📍 Backend API: http://localhost:8000
echo 📍 API Docs: http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop both servers
echo.

pause
