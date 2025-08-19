#!/bin/bash

# SonarQube Environment Setup Script
# This script helps you configure SonarQube environment variables in your .bash_profile

echo "🔧 SonarQube Environment Setup"
echo "=============================="

# Detect shell profile
if [ -f "$HOME/.bash_profile" ]; then
    PROFILE_FILE="$HOME/.bash_profile"
elif [ -f "$HOME/.zshrc" ]; then
    PROFILE_FILE="$HOME/.zshrc"
elif [ -f "$HOME/.bashrc" ]; then
    PROFILE_FILE="$HOME/.bashrc"
else
    PROFILE_FILE="$HOME/.bash_profile"
fi

echo "📁 Using profile file: $PROFILE_FILE"

# Check if SonarQube variables are already configured
if grep -q "SONAR_HOST_URL" "$PROFILE_FILE" 2>/dev/null; then
    echo "⚠️  SonarQube variables already found in $PROFILE_FILE"
    echo "Current configuration:"
    grep -E "SONAR_(HOST_URL|TOKEN)" "$PROFILE_FILE" 2>/dev/null || echo "   (variables found but not displayed)"
    echo ""
    echo "To update, please edit $PROFILE_FILE manually"
    exit 0
fi

echo ""
echo "📝 Please provide your SonarQube configuration:"
echo ""

# Get SonarQube server URL
read -p "Enter SonarQube server URL (e.g., http://sonarqube.company.com:9000): " SONAR_URL

if [ -z "$SONAR_URL" ]; then
    echo "❌ SonarQube URL is required"
    exit 1
fi

# Get SonarQube token
read -p "Enter SonarQube authentication token: " SONAR_TOKEN

if [ -z "$SONAR_TOKEN" ]; then
    echo "❌ SonarQube token is required"
    exit 1
fi

echo ""
echo "📋 Configuration to be added to $PROFILE_FILE:"
echo "export SONAR_HOST_URL=$SONAR_URL"
echo "export SONAR_TOKEN=$SONAR_TOKEN"
echo ""

read -p "Add this configuration to $PROFILE_FILE? (y/N): " CONFIRM

if [[ $CONFIRM =~ ^[Yy]$ ]]; then
    # Add configuration to profile file
    echo "" >> "$PROFILE_FILE"
    echo "# SonarQube Configuration" >> "$PROFILE_FILE"
    echo "export SONAR_HOST_URL=$SONAR_URL" >> "$PROFILE_FILE"
    echo "export SONAR_TOKEN=$SONAR_TOKEN" >> "$PROFILE_FILE"
    
    echo "✅ Configuration added to $PROFILE_FILE"
    echo ""
    echo "🔄 To activate the configuration, run:"
    echo "   source $PROFILE_FILE"
    echo ""
    echo "Or restart your terminal session."
    echo ""
    echo "🚀 You can now run SonarQube analysis with:"
    echo "   ./sonar-analysis.sh"
else
    echo "❌ Configuration not added"
    echo ""
    echo "📝 Please manually add these lines to $PROFILE_FILE:"
    echo "export SONAR_HOST_URL=$SONAR_URL"
    echo "export SONAR_TOKEN=$SONAR_TOKEN"
fi
