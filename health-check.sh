#!/bin/bash
# Health check script for Max Green Skills Development server

echo "Checking Max Green Skills Development server health..."

# Check if the server is running
if pgrep -f "node server.js" > /dev/null
then
    echo "✓ Server process is running"
else
    echo "✗ Server process is NOT running"
    exit 1
fi

# Check if the server is responding
if curl -f http://localhost:3000/health > /dev/null 2>&1
then
    echo "✓ Server is responding to health check"
else
    echo "✗ Server is NOT responding to health check"
    exit 1
fi

# Check if the main page loads
if curl -f http://localhost:3000/ > /dev/null 2>&1
then
    echo "✓ Main page is loading correctly"
else
    echo "✗ Main page is NOT loading correctly"
    exit 1
fi

# Check if contact API endpoint is accessible
if curl -f -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message"}' > /dev/null 2>&1
then
    echo "✓ Contact API endpoint is accessible"
else
    echo "✗ Contact API endpoint is NOT accessible"
    exit 1
fi

echo ""
echo "✓ All health checks passed!"
echo "Max Green Skills Development server is running properly."