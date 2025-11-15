# HR Integrated Management System - Setup & Installation Guide

## Quick Start

### Prerequisites

- **Backend:**
  - .NET 8 SDK
  - SQL Server 2022 or later
  - Redis 7.0+
  - RabbitMQ 3.12+
  - Docker (optional)

- **Frontend:**
  - Node.js 20 LTS
  - npm or yarn

- **Development Tools:**
  - Visual Studio 2022 or VS Code
  - SQL Server Management Studio
  - Postman or Insomnia (API testing)
  - Git

### System Architecture

```
┌─────────────────────────────────────────────────────┐
│  Frontend (Node Express + React/Vue)                │
│  - Responsive UI                                    │
│  - Real-time notifications                          │
└────────────────┬────────────────────────────────────┘
                 │ HTTPS
┌────────────────▼────────────────────────────────────┐
│  API Gateway (.NET 8)                               │
│  - Request routing                                  │
│  - Authentication/Authorization                     │
│  - Rate limiting                                    │
└──┬──────┬──────┬──────┬──────┬──────┬──────┬────────┘
   │      │      │      │      │      │      │
┌──▼┐ ┌──▼┐ ┌──▼┐ ┌──▼┐ ┌──▼┐ ┌──▼┐ ┌──▼┐
│EMP│ │LAV│ │PAY│ │REC│ │PER│ │TRN│ │AUD│
│   │ │   │ │   │ │   │ │   │ │   │ │   │
└───┘ └───┘ └───┘ └───┘ └───┘ └───┘ └───┘
  │      │      │      │      │      │      │
  └──────┴──────┴──────┴──────┴──────┴──────┘
         │
    ┌────▼──────┐
    │ Database  │
    │ (SQL Srv) │
    └───────────┘
```

---

## Backend Setup (C# .NET 8)

### 1. Create Backend Directory Structure

```powershell
cd c:\workbench\hr_system\backend

# Create solution
dotnet new globaljson --sdk-version 8.0

# Create solution file
dotnet new sln -n HRSystem
```

### 2. Create Core Projects

```powershell
# API Gateway
dotnet new webapi -n HRSystem.ApiGateway
dotnet sln HRSystem.sln add HRSystem.ApiGateway

# Shared Library
dotnet new classlib -n HRSystem.Shared
dotnet sln HRSystem.sln add HRSystem.Shared

# Infrastructure Library
dotnet new classlib -n HRSystem.Infrastructure
dotnet sln HRSystem.sln add HRSystem.Infrastructure

# Employee Service
dotnet new webapi -n HRSystem.Services.Employee
dotnet sln HRSystem.sln add HRSystem.Services.Employee

# Leave Service
dotnet new webapi -n HRSystem.Services.Leave
dotnet sln HRSystem.sln add HRSystem.Services.Leave

# Payroll Service
dotnet new webapi -n HRSystem.Services.Payroll
dotnet sln HRSystem.sln add HRSystem.Services.Payroll

# Recruitment Service
dotnet new webapi -n HRSystem.Services.Recruitment
dotnet sln HRSystem.sln add HRSystem.Services.Recruitment

# Performance Service
dotnet new webapi -n HRSystem.Services.Performance
dotnet sln HRSystem.sln add HRSystem.Services.Performance

# Onboarding Service
dotnet new webapi -n HRSystem.Services.Onboarding
dotnet sln HRSystem.sln add HRSystem.Services.Onboarding

# Training Service
dotnet new webapi -n HRSystem.Services.Training
dotnet sln HRSystem.sln add HRSystem.Services.Training

# Exit Service
dotnet new webapi -n HRSystem.Services.Exit
dotnet sln HRSystem.sln add HRSystem.Services.Exit

# Audit Service
dotnet new webapi -n HRSystem.Services.Audit
dotnet sln HRSystem.sln add HRSystem.Services.Audit

# Auth Service
dotnet new webapi -n HRSystem.Services.Auth
dotnet sln HRSystem.sln add HRSystem.Services.Auth

# Notification Service
dotnet new webapi -n HRSystem.Services.Notification
dotnet sln HRSystem.sln add HRSystem.Services.Notification

# Test Projects
dotnet new xunit -n HRSystem.Tests.Unit
dotnet sln HRSystem.sln add HRSystem.Tests.Unit

dotnet new xunit -n HRSystem.Tests.Integration
dotnet sln HRSystem.sln add HRSystem.Tests.Integration
```

### 3. Add NuGet Packages

```powershell
# For all service projects
$packages = @(
    "Microsoft.EntityFrameworkCore.SqlServer",
    "Microsoft.EntityFrameworkCore.Tools",
    "Microsoft.Extensions.Caching.StackExchangeRedis",
    "StackExchange.Redis",
    "MassTransit.RabbitMQ",
    "AutoMapper.Extensions.Microsoft.DependencyInjection",
    "FluentValidation",
    "FluentValidation.DependencyInjectionExtensions",
    "Serilog",
    "Serilog.AspNetCore",
    "Serilog.Sinks.Console",
    "Serilog.Sinks.File",
    "Swashbuckle.AspNetCore",
    "Microsoft.AspNetCore.Authentication.JwtBearer",
    "System.IdentityModel.Tokens.Jwt"
)

# Add to each service
foreach ($package in $packages) {
    dotnet add HRSystem.Services.Employee package $package
    dotnet add HRSystem.Services.Leave package $package
    dotnet add HRSystem.Services.Payroll package $package
    # ... add to other services
}
```

### 4. Database Setup

```powershell
# Create databases for each service
# SQL Server connection string format:
# Server=localhost;Database=HRSystem_Employee;User Id=sa;Password=YourPassword;Encrypt=false;TrustServerCertificate=true;

# Using Docker (recommended for dev)
docker run -e ACCEPT_EULA=Y -e SA_PASSWORD=P@ssw0rd@123 -p 1433:1433 -d mcr.microsoft.com/mssql/server:2022-latest

docker run -d -p 6379:6379 redis:7-alpine

docker run -d --hostname rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3.12-management-alpine
```

### 5. Configure appsettings.json

Example for Employee Service:

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft": "Warning"
    }
  },
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=HRSystem_Employee;User Id=sa;Password=P@ssw0rd@123;Encrypt=false;TrustServerCertificate=true;"
  },
  "Redis": {
    "Host": "localhost",
    "Port": 6379
  },
  "RabbitMQ": {
    "Host": "localhost",
    "Port": 5672,
    "Username": "guest",
    "Password": "guest"
  },
  "Jwt": {
    "Secret": "your-secret-key-minimum-32-characters",
    "Issuer": "hrims-api",
    "Audience": "hrims-users",
    "ExpirationMinutes": 60
  },
  "ApiGateway": {
    "Url": "https://localhost:5000"
  },
  "AllowedHosts": "*"
}
```

### 6. Build and Test

```powershell
# Restore dependencies
dotnet restore

# Build solution
dotnet build

# Run tests
dotnet test

# Run specific service
cd HRSystem.Services.Employee
dotnet run

# API will be available at https://localhost:7001 (or similar)
```

---

## Frontend Setup (Node Express)

### 1. Create Project Structure

```powershell
cd c:\workbench\hr_system\frontend

# Initialize npm project
npm init -y

# Create directory structure
mkdir src
mkdir -p src/{pages,components,services,hooks,store,styles,utils,middleware,views,public,constants}
```

### 2. Install Dependencies

```powershell
# Core dependencies
npm install express axios react react-dom react-router-dom

# UI and Styling
npm install tailwindcss postcss autoprefixer bootstrap
npm install react-bootstrap react-icons

# Form handling and validation
npm install formik yup react-hook-form

# State management
npm install redux react-redux redux-thunk
# OR
npm install pinia

# Data visualization
npm install recharts chart.js react-chartjs-2

# Authentication
npm install jsonwebtoken cookie

# Utilities
npm install date-fns lodash

# Development dependencies
npm install --save-dev webpack webpack-cli babel-loader @babel/core @babel/preset-react
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
npm install --save-dev eslint eslint-plugin-react prettier
npm install --save-dev nodemon

# Express middleware
npm install cors helmet express-session compression
npm install dotenv
```

### 3. Create Package.json Scripts

```json
{
  "scripts": {
    "start": "node src/app.js",
    "dev": "nodemon src/app.js",
    "build": "webpack --mode production",
    "test": "jest",
    "test:watch": "jest --watch",
    "lint": "eslint src",
    "lint:fix": "eslint src --fix",
    "format": "prettier --write src"
  }
}
```

### 4. Create .env File

```env
# Server
PORT=3000
NODE_ENV=development

# API
API_BASE_URL=http://localhost:5000/api
API_GATEWAY_URL=https://localhost:5000

# Database (if needed for server-side rendering)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hrims_frontend
DB_USER=admin
DB_PASSWORD=password

# Authentication
JWT_SECRET=your-jwt-secret-key
SESSION_SECRET=your-session-secret

# Email (for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
```

### 5. Create Express Server

File: `src/app.js`

```javascript
const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup (if using EJS/Handlebars)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
  res.render('index');
});

// API routes
const authRoutes = require('./routes/auth');
const employeeRoutes = require('./routes/employees');
const leaveRoutes = require('./routes/leaves');

app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/leaves', leaveRoutes);

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined 
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
```

### 6. Create Sample Component

File: `src/components/Common/Header.jsx`

```jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Header.css';

export const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="container-fluid">
        <div className="navbar">
          <Link to="/" className="logo">
            <h1>HRIMS</h1>
          </Link>
          
          <nav className="nav-menu">
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/employees">Employees</Link>
            <Link to="/leaves">Leave</Link>
            <Link to="/payroll">Payroll</Link>
            <Link to="/recruitment">Recruitment</Link>
          </nav>

          <div className="user-menu">
            <span className="user-name">{user?.firstName}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </div>
    </header>
  );
};
```

---

## Docker Deployment

### Backend Dockerfile

Create `backend/Dockerfile`:

```dockerfile
FROM mcr.microsoft.com/dotnet/sdk:8.0 as build
WORKDIR /src

COPY ["HRSystem.sln", "."]
COPY ["HRSystem.ApiGateway/", "HRSystem.ApiGateway/"]
COPY ["HRSystem.Shared/", "HRSystem.Shared/"]
COPY ["HRSystem.Services.Employee/", "HRSystem.Services.Employee/"]

RUN dotnet restore "HRSystem.sln"
RUN dotnet build -c Release

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /src/bin/Release/net8.0 .

ENV ASPNETCORE_URLS=http://+:5000
EXPOSE 5000

ENTRYPOINT ["dotnet", "HRSystem.ApiGateway.dll"]
```

### Frontend Dockerfile

Create `frontend/Dockerfile`:

```dockerfile
FROM node:20-alpine as build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app

COPY package*.json ./
RUN npm ci --production

COPY --from=build /app/dist ./dist
COPY src ./src

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  # Databases
  sqlserver:
    image: mcr.microsoft.com/mssql/server:2022-latest
    environment:
      SA_PASSWORD: P@ssw0rd@123
      ACCEPT_EULA: "Y"
    ports:
      - "1433:1433"
    volumes:
      - sqlserver_data:/var/opt/mssql

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  rabbitmq:
    image: rabbitmq:3.12-management-alpine
    ports:
      - "5672:5672"
      - "15672:15672"
    environment:
      RABBITMQ_DEFAULT_USER: guest
      RABBITMQ_DEFAULT_PASS: guest
    volumes:
      - rabbitmq_data:/var/lib/rabbitmq

  # Backend
  api-gateway:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    depends_on:
      - sqlserver
      - redis
      - rabbitmq
    environment:
      ASPNETCORE_ENVIRONMENT: Development
    networks:
      - hrims-network

  # Frontend
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    depends_on:
      - api-gateway
    environment:
      API_BASE_URL: http://api-gateway:5000/api
    networks:
      - hrims-network

volumes:
  sqlserver_data:
  redis_data:
  rabbitmq_data:

networks:
  hrims-network:
    driver: bridge
```

### Running with Docker Compose

```powershell
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

---

## Development Workflow

### 1. Backend Development

```powershell
# Create database migration
cd backend/HRSystem.Services.Employee
dotnet ef migrations add InitialCreate
dotnet ef database update

# Run tests
dotnet test

# Run service
dotnet run

# API documentation: https://localhost:7001/swagger
```

### 2. Frontend Development

```powershell
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build

# Access at http://localhost:3000
```

### 3. Testing

```powershell
# Backend unit tests
dotnet test HRSystem.Tests.Unit

# Backend integration tests
dotnet test HRSystem.Tests.Integration

# Frontend tests
npm test -- --watch

# E2E tests (after both services running)
npm run test:e2e
```

---

## Initial Configuration

### 1. Create Admin User

Execute SQL script on Employee Service database:

```sql
INSERT INTO Users (Email, FirstName, LastName, PasswordHash, IsActive)
VALUES ('admin@hrims.com', 'Admin', 'User', 'hashed_password', 1);

INSERT INTO Roles (RoleName, Description, IsActive)
VALUES ('System Administrator', 'Full system access', 1);

-- Assign role to user
INSERT INTO UserRoles (UserId, RoleId)
VALUES (1, 1);
```

### 2. Configure OAuth/SSO

- Update `appsettings.json` with Azure AD / Okta credentials
- Configure redirect URIs in identity provider

### 3. Set Up Email Notifications

- Configure SMTP settings in Environment variables
- Test email sending via Notification Service

---

## Troubleshooting

### Backend Issues

```
// Connection string error
- Check SQL Server is running
- Verify credentials in appsettings.json

// Port already in use
- Change port in appsettings.json
- Or: netstat -ano | findstr :5000

// Migration failed
- Delete latest migration: dotnet ef migrations remove
- Fix DbContext, recreate migration

// Redis connection failed
- Verify Redis is running on port 6379
- Check redis-cli connection
```

### Frontend Issues

```
// npm install fails
- Clear npm cache: npm cache clean --force
- Delete node_modules and package-lock.json
- Reinstall: npm install

// Port 3000 in use
- Change PORT in .env
- Or: Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process

// API calls failing
- Check CORS settings in backend
- Verify API_BASE_URL in .env
- Check authentication token validity
```

---

## Next Steps

1. Review `SYSTEM_BLUEPRINT.md` for detailed system architecture
2. Review `DEVELOPMENT_STANDARDS.md` for coding standards
3. Set up CI/CD pipeline (GitHub Actions/Azure DevOps)
4. Configure monitoring and logging (Application Insights)
5. Set up staging and production environments
6. Create initial data seed scripts
7. Set up automated testing pipeline

---

**Document Version:** 1.0  
**Last Updated:** January 2025

For more information, refer to:
- System Blueprint: `instructions/SYSTEM_BLUEPRINT.md`
- Development Standards: `instructions/DEVELOPMENT_STANDARDS.md`
