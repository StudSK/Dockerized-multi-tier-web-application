@echo off
REM Start Docker Application Script for Windows

echo ========================================
echo Docker Application Startup Script
echo ========================================

REM Check if Docker is running
docker ps >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Docker daemon is not running. Please start Docker Desktop.
    exit /b 1
)

echo.
echo Building and starting services...
echo.

REM Build and start all services
docker-compose up -d --build

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo Services started successfully!
    echo ========================================
    echo.
    echo Frontend:  http://localhost:3000
    echo Backend:   http://localhost:4000
    echo Database:  localhost:5432
    echo.
    echo To view logs:
    echo   docker-compose logs -f
    echo.
    echo To stop services:
    echo   run end-app.bat
    echo.
) else (
    echo Error: Failed to start services
    exit /b 1
)
