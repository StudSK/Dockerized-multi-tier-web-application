#!/bin/bash

# Start Docker Application Script for Linux/Mac

echo "========================================"
echo "Docker Application Startup Script"
echo "========================================"
echo ""

# Check if Docker is running
if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed"
    exit 1
fi

docker ps > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "Error: Docker daemon is not running. Please start Docker."
    exit 1
fi

echo "Building and starting services..."
echo ""

# Build and start all services
docker-compose up -d --build

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo "Services started successfully!"
    echo "========================================"
    echo ""
    echo "Frontend:  http://localhost:3000"
    echo "Backend:   http://localhost:4000"
    echo "Database:  localhost:5432"
    echo ""
    echo "To view logs:"
    echo "  docker-compose logs -f"
    echo ""
    echo "To stop services:"
    echo "  ./end-app.sh"
    echo ""
else
    echo "Error: Failed to start services"
    exit 1
fi
