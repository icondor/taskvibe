# SonarQube Integration Guide

This guide explains how to set up and use SonarQube code quality analysis for the SampleVibe Backend project.

## 🎯 What is SonarQube?

SonarQube is a code quality analysis tool that helps identify:
- Code smells and bugs
- Security vulnerabilities
- Code coverage
- Duplicated code
- Technical debt
- Code complexity

## 🚀 Quick Start

### 1. Prerequisites

- SonarQube Community Edition running in your network
- Authentication token from your SonarQube instance
- Maven 3.6+ installed

### 2. Configuration (Environment Variables - Recommended)

**Add to your shell profile (`~/.bash_profile`, `~/.zshrc`, etc.):**
```bash
export SONAR_HOST_URL=http://your-sonarqube-server:9000
export SONAR_TOKEN=your-secret-token-here
```

**Then reload your profile:**
```bash
source ~/.bash_profile
```

**Or restart your terminal session.**

### 3. Run Analysis

**Using the script:**
```bash
./sonar-analysis.sh
```

**Using Maven directly:**
```bash
mvn clean test sonar:sonar \
  -Dsonar.host.url="$SONAR_HOST_URL" \
  -Dsonar.login="$SONAR_TOKEN"
```

## 🔧 Configuration Details

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `SONAR_HOST_URL` | SonarQube server URL | `http://sonarqube.company.com:9000` |
| `SONAR_TOKEN` | Authentication token | `squ_abc123def456...` |

### Alternative Configuration Methods

#### Option B: Maven Settings
1. **Copy the example settings:**
   ```bash
   cp maven-settings-example.xml ~/.m2/settings.xml
   ```

2. **Edit the settings file:**
   ```xml
   <properties>
       <sonar.host.url>http://your-sonarqube-server:9000</sonar.host.url>
       <sonar.login>your-secret-token-here</sonar.login>
   </properties>
   ```

#### Option C: Command Line Parameters
Pass credentials directly in the Maven command:
```bash
mvn sonar:sonar \
  -Dsonar.host.url=http://your-sonarqube-server:9000 \
  -Dsonar.login=your-secret-token-here
```

### SonarQube Properties

Key properties in `sonar-project.properties`:

```properties
# Server configuration
sonar.host.url=http://your-sonarqube-server:9000

# Project identification
sonar.projectKey=samplevibe-backend
sonar.projectName=SampleVibe Backend
sonar.projectVersion=0.0.1-SNAPSHOT

# Source code paths
sonar.sources=src/main/java
sonar.tests=src/test/java
sonar.java.binaries=target/classes
sonar.java.test.binaries=target/test-classes

# Code coverage
sonar.coverage.jacoco.xmlReportPaths=target/site/jacoco/jacoco.xml

# Language settings
sonar.language=java
sonar.java.source=17
sonar.java.target=17
```

## 📊 Understanding Results

After running the analysis, you can view results in your SonarQube dashboard:

1. **Navigate to your SonarQube instance**
2. **Find the project**: `samplevibe-backend`
3. **Review metrics**:
   - **Reliability**: Bugs and code smells
   - **Security**: Security hotspots and vulnerabilities
   - **Maintainability**: Technical debt and code complexity
   - **Coverage**: Test coverage percentage

## 🎯 Quality Gates

The analysis includes a Quality Gate check that ensures:
- Code coverage meets minimum thresholds
- No critical or blocker issues
- Technical debt is within acceptable limits

## 🔍 Troubleshooting

### Common Issues

1. **Connection Failed**
   ```
   Error: Connection to SonarQube server failed
   ```
   **Solution**: Verify `sonar.host.url` is correct and server is accessible

2. **Authentication Failed**
   ```
   Error: Invalid authentication token
   ```
   **Solution**: Generate a new token in SonarQube and update credentials

3. **Project Already Exists**
   ```
   Error: Project already exists
   ```
   **Solution**: Use a different `sonar.projectKey` or delete the existing project

4. **No Coverage Data**
   ```
   Warning: No coverage data found
   ```
   **Solution**: Ensure tests are running and JaCoCo is generating reports

### Getting Help

- Check SonarQube server logs
- Verify network connectivity
- Ensure Maven plugins are properly configured
- Review SonarQube documentation

## 📈 Best Practices

1. **Run analysis regularly** (e.g., on every commit or pull request)
2. **Review and fix issues** before merging code
3. **Monitor quality trends** over time
4. **Set up quality gates** to enforce standards
5. **Include tests** to improve coverage metrics

## 🔗 Useful Links

- [SonarQube Documentation](https://docs.sonarqube.org/)
- [SonarQube Maven Plugin](https://docs.sonarqube.org/latest/analysis/scan/sonarscanner-for-maven/)
- [JaCoCo Code Coverage](https://www.jacoco.org/jacoco/trunk/doc/)
