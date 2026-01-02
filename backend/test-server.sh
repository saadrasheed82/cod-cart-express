#!/bin/bash

echo "Testing backend server..."
echo ""

# Test health endpoint
echo "1. Testing health endpoint..."
HEALTH_RESPONSE=$(curl -s http://localhost:5000/health)
HEALTH_STATUS=$(echo $HEALTH_RESPONSE | grep -o '"status":"healthy"' || echo "failed")

if [ "$HEALTH_STATUS" != "failed" ]; then
    echo "✅ Health check passed"
    echo "   Response: $HEALTH_RESPONSE"
else
    echo "❌ Health check failed"
    echo "   Response: $HEALTH_RESPONSE"
    exit 1
fi

echo ""

# Test status endpoint
echo "2. Testing status endpoint..."
STATUS_RESPONSE=$(curl -s http://localhost:5000/api/status)
STATUS_CHECK=$(echo $STATUS_RESPONSE | grep -o '"service":"Amazon Affiliate Automation Backend"' || echo "failed")

if [ "$STATUS_CHECK" != "failed" ]; then
    echo "✅ Status endpoint passed"
    echo "   Response: $STATUS_RESPONSE"
else
    echo "❌ Status endpoint failed"
    echo "   Response: $STATUS_RESPONSE"
    exit 1
fi

echo ""
echo "✅ All tests passed!"
