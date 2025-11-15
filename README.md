# HR Integrated Management System (HRIMS)

## Overview

The **HR Integrated Management System** is a comprehensive, enterprise-grade human resources management platform designed to support the complete employee lifecycle. Built with modern cloud-native architecture using microservices, the system provides integrated functionality across recruitment, onboarding, employee management, time and attendance, leave management, payroll processing, performance management, training, and exit management.

### Key Features

✅ **Complete Employee Lifecycle Management**
- Recruitment and applicant tracking
- Onboarding workflows
- Employee master data management
- Performance management with OKR tracking
- Training and development
- Exit and offboarding

✅ **Leave & Time Management**
- Flexible leave policies
- Multi-level approval workflows
- Time and attendance tracking
- Integration with biometric devices

✅ **Payroll Processing**
- Automated salary calculations
- Tax compliance (PAYE, POPIA)
- Multi-currency support
- Bank integration

✅ **Compliance & Security**
- POPIA, GDPR, ISO27001 compliant
- Role-based access control (RBAC)
- SSO and MFA support
- Comprehensive audit logging

✅ **Self-Service Portal**
- Employee profile management
- Leave request submission
- Payslip viewing
- Learning progress tracking

✅ **Analytics & Reporting**
- HR dashboards
- Custom reporting
- Data export capabilities
- Compliance reports

---

## System Architecture

### Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend** | Node.js Express + React/Vue | 20 LTS + 18/3.3+ |
| **Backend** | C# .NET | 8.0 |
| **Database** | SQL Server + Redis | 2022+ + 7.0+ |
| **Message Queue** | RabbitMQ | 3.12+ |
| **Container** | Docker | Latest |
| **Cloud** | Azure / AWS | Latest |

### Microservices Architecture

```
┌──────────────────────────────────────────────────────┐
│                   Frontend Portal                      │
│            (Node Express + React/Vue)                 │
└───────────────────────┬────────────────────────────────┘
                        │ REST/WebSocket
┌───────────────────────▼────────────────────────────────┐
│              API Gateway (.NET 8)                      │
│  - Authentication & Authorization                     │
│  - Request routing & rate limiting                    │
│  - Response formatting                                │
└─┬──┬──┬──┬──┬──┬──┬───────────────────────────────────┘
  │  │  │  │  │  │  │
┌─▼─┐│  │  │  │  │  └─────────────────────────┐
│ 1 ││  │  │  │  │                             │
└───┘│  │  │  │  │  ┌──────────────────────────▼──┐
Employee Service
     │  │  │  │  │  │
     ▼  ▼  ▼  ▼  ▼  ▼  ┌──────────────────────────┐
     │  │  │  │  │  │  │  Audit Service           │
     │  │  │  │  │  │  │                          │
     ▼  ▼  ▼  ▼  ▼  ▼  │  Notification Service    │
     Leave / Payroll / Recruitment / etc.
                       │  Auth Service            │
                       └──────────────────────────┘
                              │
                       ┌──────▼──────┐
                       │ SQL Server  │
                       │ Redis Cache │
                       │ RabbitMQ    │
                       └─────────────┘
```

---

## Quick Start

### Prerequisites

- **Backend:** .NET 8 SDK, SQL Server 2022, Redis, RabbitMQ
- **Frontend:** Node.js 20 LTS
- **Dev Tools:** Docker, Git, Visual Studio Code / Visual Studio 2022

### Installation

#### 1. Clone Repository
```bash
git clone https://github.com/yourorg/hr-integrated-management-system.git
cd hr-integrated-management-system
```

#### 2. Set Up Backend

```bash
cd backend

# Install .NET 8 if not already installed
dotnet --version

# Restore dependencies
dotnet restore

# Update database
dotnet ef database update

# Run API Gateway
cd HRSystem.ApiGateway
dotnet run

# API will be available at https://localhost:5000
```

#### 3. Set Up Frontend

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev

# Access at http://localhost:3000
```

#### 4. Using Docker (Recommended)

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Access
# Frontend: http://localhost:3000
# API: https://localhost:5000
# Swagger: https://localhost:5000/swagger/ui
```

### Documentation Structure

```
instructions/
├── SYSTEM_BLUEPRINT.md           # Complete system architecture
├── DEVELOPMENT_STANDARDS.md       # Coding standards and conventions
├── DATABASE_DESIGN.md             # Data models and schema
├── SECURITY_AND_COMPLIANCE.md     # Security & compliance implementation
├── SETUP_AND_INSTALLATION.md      # Setup and deployment guide
└── README.md                      # This file
```

---

## Core Modules

### 1. Employee Management
- Employee master data
- Department and role management
- Hierarchical structure
- Skills and qualifications

### 2. Recruitment
- Job postings
- Applicant tracking
- Interview management
- Offer generation

### 3. Leave Management
- Leave request workflows
- Multi-level approvals
- Leave balance tracking
- Leave policy management

### 4. Payroll Processing
- Salary calculations
- Tax compliance
- Deductions and allowances
- Payslip generation

### 5. Performance Management
- OKR tracking
- Performance reviews
- 360-degree feedback
- Career development

### 6. Time & Attendance
- Clock in/out
- Attendance reports
- Overtime tracking
- Biometric integration

### 7. Training & Development
- Course management
- Learning paths
- Certification tracking
- Integration with LMS

### 8. Exit & Offboarding
- Resignation processing
- Exit interviews
- Final settlement
- Asset recovery

### 9. Audit & Reporting
- Compliance logging
- Custom reports
- Analytics dashboards
- Data export

### 10. Notifications
- Email alerts
- In-system notifications
- SMS (optional)
- Real-time updates

---

## User Roles

| Role | Responsibilities |
|------|------------------|
| **System Administrator** | Full system access, user management, system configuration |
| **HR Administrator** | Employee management, recruitment, leave processing, payroll |
| **HR Manager** | Limited HR operations, leave approvals, reporting |
| **Manager** | Team member management, leave approvals for team |
| **Payroll Officer** | Payroll processing, tax compliance, salary adjustments |
| **Employee** | Self-service functions, profile, leave requests |

---

## Security Highlights

✓ **Authentication:** OAuth 2.0, SSO (Azure AD, Okta), MFA  
✓ **Encryption:** TLS 1.3 in transit, AES-256 at rest  
✓ **Authorization:** Role-based access control (RBAC)  
✓ **Compliance:** POPIA, GDPR, ISO27001  
✓ **Audit:** Comprehensive logging of all sensitive operations  
✓ **Data Protection:** Encrypted sensitive fields, masked in logs  

Refer to `SECURITY_AND_COMPLIANCE.md` for detailed security architecture.

---

## API Documentation

Once the backend is running, access the interactive API documentation at:

```
https://localhost:5000/swagger/ui
```

### Example Endpoints

```
GET    /api/v1/employees                    # List employees
POST   /api/v1/employees                    # Create employee
GET    /api/v1/employees/{id}               # Get employee
PUT    /api/v1/employees/{id}               # Update employee
DELETE /api/v1/employees/{id}               # Delete employee

GET    /api/v1/leave-requests               # List leave requests
POST   /api/v1/leave-requests               # Submit leave request
PUT    /api/v1/leave-requests/{id}/approve  # Approve leave

GET    /api/v1/payroll                      # List payroll cycles
POST   /api/v1/payroll/process              # Process payroll
```

For complete API specification, refer to OpenAPI documentation.

---

## Development

### Running Tests

```bash
# Backend unit tests
cd backend
dotnet test HRSystem.Tests.Unit

# Backend integration tests
dotnet test HRSystem.Tests.Integration

# Frontend tests
cd frontend
npm test
```

### Code Quality

```bash
# Backend
dotnet format

# Frontend
npm run lint
npm run lint:fix
```

### Database Migrations

```bash
# Create migration
dotnet ef migrations add MigrationName --project HRSystem.Services.Employee

# Update database
dotnet ef database update --project HRSystem.Services.Employee

# Remove last migration
dotnet ef migrations remove --project HRSystem.Services.Employee
```

---

## Deployment

### Development Environment
- Local or Docker-based setup
- Debug logging enabled
- Mock external services

### Staging Environment
- Staging-grade infrastructure
- Real external API connections
- Performance monitoring

### Production Environment
- High-availability setup
- Auto-scaling enabled
- Comprehensive monitoring
- Audit logging active

### Deployment Steps

1. **Build & Test**
   ```bash
   dotnet build
   dotnet test
   npm test
   ```

2. **Create Docker Images**
   ```bash
   docker-compose build
   ```

3. **Push to Registry**
   ```bash
   docker tag hrims-backend:latest myregistry.azurecr.io/hrims-backend:latest
   docker push myregistry.azurecr.io/hrims-backend:latest
   ```

4. **Deploy to Kubernetes/Azure**
   ```bash
   kubectl apply -f k8s/
   ```

---

## Monitoring & Logging

### Application Insights
- Performance monitoring
- Custom metrics
- Dependency tracking
- Request tracing

### Structured Logging (Serilog)
- Centralized log aggregation
- Multiple sinks (Console, File, Application Insights)
- Context enrichment
- Performance metrics

### Health Checks
```
https://localhost:5000/health
https://localhost:5000/health/ready
```

---

## Contributing

### Development Workflow

1. Create a feature branch
   ```bash
   git checkout -b feature/feature-name
   ```

2. Make changes following code standards (see `DEVELOPMENT_STANDARDS.md`)

3. Commit with meaningful messages
   ```bash
   git commit -m "feat: add employee validation"
   ```

4. Push and create pull request
   ```bash
   git push origin feature/feature-name
   ```

5. Code review and merge to develop

### Code Review Checklist

- ✓ Code follows naming conventions
- ✓ Comments explain complex logic
- ✓ Error handling comprehensive
- ✓ No hardcoded values
- ✓ Security practices followed
- ✓ Unit tests included
- ✓ No code duplication

---

## Troubleshooting

### Backend Issues

| Issue | Solution |
|-------|----------|
| Connection refused | Check SQL Server, Redis, RabbitMQ services running |
| Port already in use | Change port in appsettings.json or kill process |
| Migration failed | Delete latest migration, fix DbContext, recreate |

### Frontend Issues

| Issue | Solution |
|-------|----------|
| npm install fails | Clear cache: `npm cache clean --force` |
| API calls failing | Check CORS, verify API_BASE_URL in .env |
| Port 3000 in use | Change PORT in .env or use different port |

### Database Issues

| Issue | Solution |
|-------|----------|
| Connection string error | Verify credentials in appsettings.json |
| Migration conflicts | Use `dotnet ef database update` to latest |
| Encryption issues | Check TDE certificate in SQL Server |

---

## Performance Optimization

### Backend Optimization
- Redis caching for frequently accessed data
- Database indexing on query columns
- Async/await for I/O operations
- Connection pooling

### Frontend Optimization
- React lazy loading and code splitting
- Image optimization
- Bundle size analysis
- Service worker for offline support

### Database Optimization
- Query execution plans analysis
- Statistics updates
- Index fragmentation management
- Partition pruning for large tables

---

## Future Enhancements

🚀 **Planned Features:**
- AI-assisted CV screening
- Chatbot for employee support
- Biometric integration
- Mobile app (iOS/Android)
- Advanced analytics with AI
- Integration with payment gateways
- WhatsApp notifications

---

## Support & Contact

- **Documentation:** See `instructions/` folder
- **Issue Tracking:** GitHub Issues
- **Discussions:** GitHub Discussions
- **Email:** support@hrims.com

---

## License

This project is licensed under the MIT License - see LICENSE file for details.

---

## Acknowledgments

- Built with modern best practices
- Follows SOLID principles
- Microservices architecture
- Cloud-native design

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Jan 2025 | Initial release with core modules |

---

**Last Updated:** January 2025  
**Maintained By:** HR System Team

---

## Quick Links

📚 [System Blueprint](instructions/SYSTEM_BLUEPRINT.md)  
📖 [Development Standards](instructions/DEVELOPMENT_STANDARDS.md)  
🗄️ [Database Design](instructions/DATABASE_DESIGN.md)  
🔐 [Security & Compliance](instructions/SECURITY_AND_COMPLIANCE.md)  
⚙️ [Setup & Installation](instructions/SETUP_AND_INSTALLATION.md)  

---

For more information and detailed documentation, please refer to the comprehensive guides in the `instructions/` folder.
