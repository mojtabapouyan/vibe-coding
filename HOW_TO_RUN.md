# How to Run the Spring Boot Dating Application

## Prerequisites

You need to install **Java 17 or higher** and **Maven** to run this application.

## Option 1: Install Java and Maven (Recommended)

### Step 1: Install Java 17+

**Windows:**
1. Download Java 17+ from: https://adoptium.net/ (or Oracle JDK)
2. Install it
3. Add Java to PATH:
   - Open System Properties → Environment Variables
   - Add `JAVA_HOME` variable pointing to your Java installation (e.g., `C:\Program Files\Java\jdk-17`)
   - Add `%JAVA_HOME%\bin` to your PATH variable

**Verify installation:**
```bash
java -version
```

### Step 2: Install Maven

**Windows (using winget):**
```bash
winget install Maven.Maven
```

**Or download manually:**
1. Download from: https://maven.apache.org/download.cgi
2. Extract to a folder (e.g., `C:\Program Files\Apache\maven`)
3. Add `MAVEN_HOME` environment variable
4. Add `%MAVEN_HOME%\bin` to PATH

**Verify installation:**
```bash
mvn --version
```

### Step 3: Run the Application

Once Java and Maven are installed:

```bash
# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The application will start on **http://localhost:8080**

---

## Option 2: Use Maven Wrapper (No Maven Installation Needed)

I've created a Maven wrapper for you. You still need Java, but not Maven.

### Step 1: Install Java (same as Option 1, Step 1)

### Step 2: Run using Maven Wrapper

```bash
# Build the project
.\mvnw.cmd clean install

# Run the application
.\mvnw.cmd spring-boot:run
```

---

## Option 3: Run the JAR File Directly

After building, you can run the JAR file:

```bash
# Build and package
mvn clean package

# Run the JAR
java -jar target/dating-app-1.0.0.jar
```

---

## Quick Start (If Java is Already Installed)

If you have Java installed but it's not in PATH, you can:

1. **Find Java installation:**
   - Common locations: `C:\Program Files\Java\`, `C:\Program Files (x86)\Java\`
   - Or search for `java.exe` on your system

2. **Set JAVA_HOME temporarily in PowerShell:**
   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
   $env:PATH = "$env:JAVA_HOME\bin;$env:PATH"
   ```

3. **Then run:**
   ```bash
   .\mvnw.cmd spring-boot:run
   ```

---

## Troubleshooting

### "JAVA_HOME not found"
- Install Java 17+ and set JAVA_HOME environment variable
- Or set it temporarily in your current terminal session

### "mvn: command not found"
- Install Maven and add it to PATH
- Or use the Maven wrapper: `.\mvnw.cmd` instead of `mvn`

### Port 8080 already in use
- Change the port in `src/main/resources/application.properties`:
  ```
  server.port=8081
  ```

### Application won't start
- Make sure Java 17+ is installed
- Check that port 8080 is available
- Review the console output for error messages

---

## Access the Application

Once running:
- **Web UI:** http://localhost:8080
- **API Endpoints:** http://localhost:8080/api/users
- **H2 Console:** http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:datingdb`
  - Username: `sa`
  - Password: (leave empty)

---

## Need Help?

If you're having trouble:
1. Make sure Java 17+ is installed: `java -version`
2. Make sure Maven is installed (or use mvnw.cmd): `mvn --version` or `.\mvnw.cmd --version`
3. Check that port 8080 is not in use
4. Review the error messages in the console

