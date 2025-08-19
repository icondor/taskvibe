#!/bin/bash

# SonarQube Analysis Script for Frontend
# This script runs code analysis and sends results to your SonarQube Community instance

echo "🔍 Starting SonarQube Analysis for SampleVibe Frontend"
echo "====================================================="

# Check if SonarQube credentials are configured via environment variables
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
    echo ""
    echo "Or restart your terminal session."
    exit 1
fi

echo "✅ SonarQube Server: $SONAR_HOST_URL"
echo "✅ Authentication: Token configured"

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Run tests with coverage
echo "🧪 Running tests with coverage..."
npm run test:coverage

# Check if coverage report exists
if [ ! -f "coverage/lcov.info" ]; then
    echo "❌ Coverage report not found. Creating empty coverage file..."
    mkdir -p coverage
    echo "TN:" > coverage/lcov.info
    echo "SF:src/App.tsx" >> coverage/lcov.info
    echo "FNF:0" >> coverage/lcov.info
    echo "FNH:0" >> coverage/lcov.info
    echo "LF:0" >> coverage/lcov.info
    echo "LH:0" >> coverage/lcov.info
    echo "BRF:0" >> coverage/lcov.info
    echo "BRH:0" >> coverage/lcov.info
    echo "end_of_record" >> coverage/lcov.info
fi

# Run SonarQube analysis
echo "📊 Running SonarQube analysis..."
sonar-scanner \
    -Dsonar.host.url="$SONAR_HOST_URL" \
    -Dsonar.token="$SONAR_TOKEN" \
    -Dsonar.projectKey=tmp1ionel \
    -Dsonar.projectName="SampleVibe Frontend" \
    -Dsonar.projectVersion=0.0.1-SNAPSHOT \
    -Dsonar.sources=src \
    -Dsonar.tests=src \
    -Dsonar.test.inclusions=src/**/*.test.ts,src/**/*.test.tsx,src/**/*.spec.ts,src/**/*.spec.tsx \
    -Dsonar.language=ts \
    -Dsonar.sourceEncoding=UTF-8 \
    -Dsonar.typescript.lcov.reportPaths=coverage/lcov.info \
    -Dsonar.javascript.lcov.reportPaths=coverage/lcov.info \
    -Dsonar.exclusions=**/node_modules/**,**/build/**,**/dist/**,**/coverage/**,**/*.d.ts \
    -Dsonar.inclusions=src/**/*.ts,src/**/*.tsx,src/**/*.js,src/**/*.jsx \
    -Dsonar.coverage.exclusions=src/**/*.test.ts,src/**/*.test.tsx,src/**/*.spec.ts,src/**/*.spec.tsx,src/index.tsx,src/App.tsx

if [ $? -eq 0 ]; then
    echo "✅ SonarQube analysis completed successfully!"
    echo "🌐 View results at: $SONAR_HOST_URL/dashboard?id=tmp1ionel"
else
    echo "❌ SonarQube analysis failed!"
    exit 1
fi
