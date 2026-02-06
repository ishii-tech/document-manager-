@echo off
title Document Manager Server
color 0A

echo.
echo ========================================
echo Document Manager - Server Startup
echo ========================================
echo.

echo Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    color 0C
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo OK: Node.js found

echo Checking npm...
npm --version >nul 2>&1
if errorlevel 1 (
    color 0C
    echo ERROR: npm is not installed!
    pause
    exit /b 1
)
echo OK: npm found

echo.
echo Installing/updating dependencies...
call npm install

echo.
echo ========================================
echo Starting server...
echo ========================================
echo.

call npm start

pause
