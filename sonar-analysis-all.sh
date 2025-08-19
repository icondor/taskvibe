#!/bin/bash

# Combined SonarQube Analysis Script
# This script runs code analysis for both backend and frontend

echo "🔍 Starting SonarQube Analysis for Complete Project"
echo "=================================================="

# Check if SonarQube credentials are configured
if [ -z "$SONAR_HOST_URL" ] || [ -z "$SONAR_TOKEN" ]; then
    echo "❌ Error: SonarQube credentials not found in environment variables"
    echo ""
    echo "📋 Please add these to your ~/.bash_profile:"
    echo ""
    echo "export SONAR_HOST_URL=http://your-sonarqube-server:9000"
    echo "export SONAR_TOKEN=your-secret-token-here"
    echo ""
    echo "Then reload your profile:"
    echo "source ~/.bash_profile"
    exit 1
fi

echo "✅ SonarQube Server: $SONAR_HOST_URL"
echo "✅ Authentication: Token configured"
echo ""

# Run Backend Analysis
echo "🔧 Analyzing Backend (Java/Spring Boot)..."
echo "----------------------------------------"
cd backend
if ./sonar-analysis.sh; then
    echo "✅ Backend analysis completed successfully!"
else
    echo "❌ Backend analysis failed!"
    exit 1
fi
cd ..

echo ""

# Run Frontend Analysis
echo "🎨 Analyzing Frontend (React/TypeScript)..."
echo "------------------------------------------"
cd frontend
if ./sonar-analysis.sh; then
    echo "✅ Frontend analysis completed successfully!"
else
    echo "❌ Frontend analysis failed!"
    exit 1
fi
cd ..

echo ""
echo "🎉 Complete SonarQube analysis finished!"
echo "========================================"
echo "📊 View results:"
echo "   Backend:  $SONAR_HOST_URL/dashboard?id=tmp1ionel"
echo "   Frontend: $SONAR_HOST_URL/dashboard?id=tmp1ionel"
