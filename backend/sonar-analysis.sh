#!/bin/bash

# SonarQube Analysis Script
# This script runs code analysis and sends results to your SonarQube Community instance

echo "🔍 Starting SonarQube Analysis for SampleVibe Backend"
echo "=================================================="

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

# Clean and compile the project
echo "🔧 Cleaning and compiling project..."
mvn clean compile

# Run tests with coverage
echo "🧪 Running tests with coverage..."
mvn test

# Run SonarQube analysis
echo "📊 Running SonarQube analysis..."
mvn sonar:sonar \
    -Dsonar.host.url="$SONAR_HOST_URL" \
    -Dsonar.token="$SONAR_TOKEN" \
    -Dsonar.projectKey=tmp1ionel \
    -Dsonar.projectName="SampleVibe Backend" \
    -Dsonar.projectVersion=0.0.1-SNAPSHOT \
    -Dsonar.sources=src/main/java \
    -Dsonar.tests=src/test/java \
    -Dsonar.java.binaries=target/classes \
    -Dsonar.java.test.binaries=target/test-classes \
    -Dsonar.coverage.jacoco.xmlReportPaths=target/site/jacoco/jacoco.xml \
    -Dsonar.language=java \
    -Dsonar.sourceEncoding=UTF-8 \
    -Dsonar.java.source=17 \
    -Dsonar.java.target=17

if [ $? -eq 0 ]; then
    echo "✅ SonarQube analysis completed successfully!"
    echo "🌐 View results at: $SONAR_HOST_URL/dashboard?id=tmp1ionel"
else
    echo "❌ SonarQube analysis failed!"
    exit 1
fi
