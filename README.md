# TaskVibe - Task Management Application

A modern task management web application built with Spring Boot (REST API) and React (TypeScript frontend), featuring JPA persistence to PostgreSQL and SonarQube code quality analysis.

## 🚀 Features

- **Task Management**: Create, read, update, and delete tasks
- **Due Date Support**: Optional due dates with date/time picker
- **Search Functionality**: Search tasks by description
- **Overdue Detection**: Visual indicators for overdue tasks
- **Modern UI**: Clean, responsive React interface
- **RESTful API**: Spring Boot backend with comprehensive endpoints
- **Database Persistence**: PostgreSQL with JPA/Hibernate
- **Code Quality**: SonarQube integration for code analysis

## 🏗️ Architecture

- **Backend**: Spring Boot 3.2.0 with Java 17
- **Frontend**: React 18 with TypeScript
- **Database**: PostgreSQL 15 (Docker container)
- **Build Tool**: Maven
- **Code Quality**: SonarQube Community Edition

## 📋 Prerequisites

- Java 17 or higher
- Node.js 16 or higher
- Docker and Docker Compose
- Maven 3.6+
- SonarQube Community Edition (for code quality analysis)

## 🛠️ Setup Instructions

### 1. Clone and Setup

```bash
# Clone the repository
git clone <repository-url>
cd samplevibecodingjava

# Set up environment variables
./setup-env.sh

# Make setup script executable
chmod +x setup.sh

# Run initial setup (starts PostgreSQL and builds backend)
./setup.sh
```

### 2. Database Setup

The application uses PostgreSQL running in a Docker container:

```bash
# Start PostgreSQL container
docker-compose up -d

# Check if database is running
docker-compose ps
```

### 3. Backend Setup

```bash
cd backend

# Build the application
mvn clean compile

# Run the application
mvn spring-boot:run
```

The backend will be available at `http://localhost:8080`

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The frontend will be available at `http://localhost:3000`

## 🔧 SonarQube Configuration

### Quick Setup

1. **Run the setup script:**
   ```bash
   cd backend
   ./sonar-setup.sh
   ```

2. **Follow the prompts** to configure your SonarQube server URL and authentication token

3. **Reload your shell profile:**
   ```bash
   source ~/.bash_profile
   ```

### Manual Configuration

Add these environment variables to your `~/.bash_profile`:

```bash
export SONAR_HOST_URL=http://your-sonarqube-server:9000
export SONAR_TOKEN=your-secret-token-here
```

Then reload your profile:
```bash
source ~/.bash_profile
```

### Run Code Analysis

```bash
cd backend
./sonar-analysis.sh
```

## 📚 API Endpoints

### Tasks

- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `GET /api/tasks/search?keyword={keyword}` - Search tasks
- `GET /api/tasks/with-due-date` - Get tasks with due dates
- `GET /api/tasks/without-due-date` - Get tasks without due dates
- `GET /api/tasks/overdue` - Get overdue tasks

### Task Object Structure

```json
{
  "id": 1,
  "task": "Complete project documentation",
  "dueDate": "2024-01-15T14:30:00",
  "createdAt": "2024-01-10T10:00:00",
  "updatedAt": "2024-01-10T10:00:00"
}
```

## 🗄️ Database Schema

### Tasks Table

| Column | Type | Description |
|--------|------|-------------|
| `id` | BIGINT | Primary key (auto-generated) |
| `task` | VARCHAR(1000) | Task description (required) |
| `due_date` | TIMESTAMP | Optional due date and time |
| `created_at` | TIMESTAMP | Creation timestamp |
| `updated_at` | TIMESTAMP | Last update timestamp |

## 🧪 Testing

### Backend Tests

```bash
cd backend
mvn test
```

### Frontend Tests

```bash
cd frontend
npm test
```

## 📊 Code Quality

The project includes SonarQube integration for code quality analysis:

- **Code Coverage**: JaCoCo integration
- **Code Quality**: SonarQube analysis
- **Quality Gates**: Automated quality checks

### Running Quality Analysis

```bash
cd backend
./sonar-analysis.sh
```

View results in your SonarQube dashboard at: `http://your-sonarqube-server:9000/dashboard?id=samplevibe-backend`

## 🐳 Docker Support

### Database Only

```bash
# Start PostgreSQL
docker-compose up -d

# Stop PostgreSQL
docker-compose down
```

### Full Application (Future Enhancement)

The application can be containerized for production deployment.

## 🔍 Troubleshooting

### Common Issues

1. **Port 8080 already in use**
   ```bash
   # Find and kill the process
   lsof -ti:8080 | xargs kill -9
   ```

2. **Database connection failed**
   ```bash
   # Check if PostgreSQL is running
   docker-compose ps
   
   # Restart if needed
   docker-compose restart
   ```

3. **SonarQube analysis failed**
   - Verify environment variables are set: `echo $SONAR_HOST_URL`
   - Check network connectivity to SonarQube server
   - Verify authentication token is correct

## 📝 Development

### Project Structure

```
samplevibecodingjava/
├── backend/                 # Spring Boot application
│   ├── src/main/java/      # Java source code
│   ├── src/main/resources/ # Configuration files
│   ├── src/test/java/      # Test code
│   └── pom.xml            # Maven configuration
├── frontend/               # React application
│   ├── src/               # TypeScript source code
│   ├── public/            # Static assets
│   └── package.json       # Node.js dependencies
├── docker-compose.yml     # Database configuration
├── setup.sh              # Initial setup script
└── README.md             # This file
```

### Adding New Features

1. **Backend**: Add new entities, repositories, services, and controllers
2. **Frontend**: Create new React components and update routing
3. **Database**: Update schema as needed (JPA will handle migrations)
4. **Tests**: Add corresponding unit and integration tests

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Run code quality analysis
6. Submit a pull request

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review SonarQube analysis results
3. Check application logs
4. Create an issue in the repository
