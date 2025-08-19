#!/bin/bash

# Environment Setup Script for TaskVibe
# This script helps you configure environment variables for the project

echo "🔧 TaskVibe Environment Setup"
echo "============================="

# Check if .env file already exists
if [ -f ".env" ]; then
    echo "⚠️  .env file already exists"
    read -p "Do you want to overwrite it? (y/N): " OVERWRITE
    if [[ ! $OVERWRITE =~ ^[Yy]$ ]]; then
        echo "Setup cancelled."
        exit 0
    fi
fi

echo ""
echo "📝 Please provide your configuration:"
echo ""

# Get database username
read -p "Database username (default: postgres): " DB_USERNAME
DB_USERNAME=${DB_USERNAME:-postgres}

# Get database password
read -s -p "Database password: " DB_PASSWORD
echo ""

if [ -z "$DB_PASSWORD" ]; then
    echo "❌ Database password is required"
    exit 1
fi

# Get SonarQube configuration (optional)
echo ""
echo "🔍 SonarQube Configuration (optional - press Enter to skip):"
read -p "SonarQube server URL: " SONAR_HOST_URL
read -s -p "SonarQube token: " SONAR_TOKEN
echo ""

# Create .env file
echo "Creating .env file..."
cat > .env << EOF
# Database Configuration
DB_USERNAME=$DB_USERNAME
DB_PASSWORD=$DB_PASSWORD

# SonarQube Configuration (optional)
EOF

if [ ! -z "$SONAR_HOST_URL" ]; then
    echo "SONAR_HOST_URL=$SONAR_HOST_URL" >> .env
fi

if [ ! -z "$SONAR_TOKEN" ]; then
    echo "SONAR_TOKEN=$SONAR_TOKEN" >> .env
fi

cat >> .env << EOF

# Application Configuration
SPRING_PROFILES_ACTIVE=dev
EOF

echo "✅ Environment configuration created successfully!"
echo ""
echo "📋 Next steps:"
echo "1. Review the .env file: cat .env"
echo "2. Start the database: docker-compose up -d"
echo "3. Start the backend: cd backend && mvn spring-boot:run"
echo "4. Start the frontend: cd frontend && npm start"
echo ""
echo "🔒 Security note: The .env file is already in .gitignore and will not be committed to version control."
