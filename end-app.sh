#!/bin/bash

# End Docker Application Script for Linux/Mac

echo "========================================"
echo "Docker Application Shutdown Script"
echo "========================================"
echo ""
echo "Stopping and removing all containers..."
echo ""

docker-compose down

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo "Services stopped successfully!"
    echo "========================================"
    echo ""
    echo "Note: Data in named volumes is preserved."
    echo "To remove volumes as well, use:"
    echo "  docker-compose down -v"
    echo ""
else
    echo "Error: Failed to stop services"
    exit 1
fi
