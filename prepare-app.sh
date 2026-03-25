#!/bin/bash

# Prepare Docker Application Script for Linux/Mac
# This script builds images and initializes the database

echo "========================================"
echo "Docker Application Preparation Script"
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

echo ""
echo "Step 1: Building Docker images..."
docker-compose build

if [ $? -ne 0 ]; then
    echo "Error: Failed to build images"
    exit 1
fi

echo ""
echo "========================================"
echo "Preparation complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "  1. Run: ./start-app.sh"
echo "  2. Visit: http://localhost:3000"
echo ""
