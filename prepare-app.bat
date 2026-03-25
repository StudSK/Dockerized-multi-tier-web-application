@echo off
REM Prepare Docker Application Script for Windows
REM This script builds images and initializes the database

echo ========================================
echo Docker Application Preparation Script
echo ========================================
echo.

REM Check if Docker is running
docker ps >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Docker daemon is not running. Please start Docker Desktop.
    exit /b 1
)

echo.
echo Step 1: Building Docker images...
docker-compose build

if %errorlevel% neq 0 (
    echo Error: Failed to build images
    exit /b 1
)

echo.
echo ========================================
echo Preparation complete!
echo ========================================
echo.
echo Next steps:
echo   1. Run: start-app.bat
echo   2. Visit: http://localhost:3000
echo.
