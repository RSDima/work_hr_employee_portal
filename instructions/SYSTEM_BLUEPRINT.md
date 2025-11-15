# HR Integrated Management System - Blueprint

## Project Overview

**System Name:** HR Integrated Management System (HRIMS)  
**Version:** 1.0  
**Architecture:** Microservices-based  
**Backend:** C# .NET 8  
**Frontend:** Node.js Express  
**Database:** SQL Server (primary) + Redis (caching)

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Microservices Structure](#microservices-structure)
3. [Core Modules](#core-modules)
4. [Technology Stack](#technology-stack)
5. [Database Design](#database-design)
6. [API Standards](#api-standards)
7. [Security & Compliance](#security--compliance)
8. [Workflows](#workflows)
9. [Development Guidelines](#development-guidelines)

---

## Architecture Overview

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend (Node Express)                 │
│          (React/Vue.js, Responsive, Accessibility)          │
└──────────────────────┬──────────────────────────────────────┘
                       │ REST/WebSocket
┌──────────────────────▼──────────────────────────────────────┐
│                  API Gateway (NET 8)                         │
│         (Request routing, auth, rate limiting)              │
└──────────────────────┬──────────────────────────────────────┘
       │              │              │              │
┌──────▼──┐  ┌───────▼──┐  ┌────────▼──┐  ┌──────▼──┐
│ Employee│  │  Leave   │  │  Payroll  │  │ Training│
│ Service │  │ Service  │  │  Service  │  │ Service │
└─────────┘  └──────────┘  └───────────┘  └─────────┘

┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐
│Recruitment│ │Performance│ │ Onboarding│ │ Audit   │
│  Service │  │ Service  │  │  Service  │  │ Service │
└──────────┘  └──────────┘  └───────────┘  └─────────┘

          ┌─────────────────────────────┐
          │  Shared Libraries & Utils   │
          │  (Auth, Logging, Caching)   │
          └─────────────────────────────┘

          ┌─────────────────────────────┐
          │  SQL Server + Redis Cache   │
          │  Message Queue (RabbitMQ)   │
          └─────────────────────────────┘
```

### Key Principles

- **Separation of Concerns:** Each microservice owns its data and business logic
- **Stateless Services:** All services are horizontally scalable
- **Event-Driven Communication:** Asynchronous communication via message queues
- **API Gateway Pattern:** Single entry point for all client requests
- **Database per Service:** Each microservice has its own database schema
- **Resilience:** Circuit breakers, retry policies, and graceful degradation

---

## Microservices Structure

### Core Microservices

1. **Employee Service**
   - Employee master data management
   - Department and role management
   - Employee hierarchy and reporting structure
   - Responsibilities: CRUD operations for employee records

2. **Recruitment Service**
   - Job posting management
   - Applicant tracking system (ATS)
   - Interview scheduling
   - Offer management
   - Responsibilities: End-to-end recruitment workflow

3. **Onboarding Service**
   - New employee onboarding tasks
   - Document collection and e-signatures
   - Equipment allocation
   - Training schedule assignment
   - Responsibilities: Onboarding workflow orchestration

4. **Time & Attendance Service**
   - Clock in/out tracking
   - Attendance reports
   - Biometric device integration
   - Responsibilities: Attendance data collection and validation

5. **Leave Management Service**
   - Leave request submission and approval
   - Leave balance calculation
   - Leave policy management
   - Carry-over rules
   - Responsibilities: Complete leave lifecycle management

6. **Payroll Service**
   - Salary structure management
   - Payroll cycle processing
   - Tax calculations
   - Deductions and allowances
   - Integration with external payroll systems
   - Responsibilities: Payroll processing and compliance

7. **Performance Management Service**
   - OKR (Objectives & Key Results) tracking
   - Performance review cycles
   - 360-degree feedback
   - Goal management
   - Responsibilities: Performance evaluation workflows

8. **Training & Development Service**
   - Course catalog management
   - Learning path creation
   - Course assignments and tracking
   - Certification management
   - Integration with learning platforms
   - Responsibilities: L&D program management

9. **Exit & Offboarding Service**
   - Resignation processing
   - Exit interviews
   - Asset recovery
   - Deactivation workflows
   - Final settlement calculations
   - Responsibilities: Employee exit lifecycle

10. **Audit & Reporting Service**
    - Audit logging for all sensitive operations
    - Report generation (HR, Financial, Compliance)
    - Analytics dashboard data
    - Responsibilities: Compliance and reporting

11. **Notification Service**
    - Email notifications
    - In-system notifications
    - SMS alerts (optional)
    - Notification scheduling
    - Responsibilities: Multi-channel notifications

12. **Authentication & Authorization Service**
    - SSO integration (OAuth 2.0, SAML)
    - MFA implementation
    - Role-based access control (RBAC)
    - Permission management
    - Responsibilities: Identity and access management

---

## Core Modules

### 1. Recruitment & Applicant Tracking
- **Functionality:**
  - Job posting creation and distribution
  - Applicant resume screening (with AI support)
  - Interview scheduling and management
  - Offer generation and e-signature
  - Applicant status tracking
  - Integration with job portals

### 2. Onboarding
- **Functionality:**
  - Pre-boarding tasks
  - Document collection (I-9, tax forms, agreements)
  - Hardware/software allocation
  - Access provisioning
  - Training schedule creation
  - Buddy assignment

### 3. Employee Master Data
- **Functionality:**
  - Employee profile management
  - Department/role assignment
  - Contact information management
  - Emergency contacts
  - Skills and qualifications
  - Employment history tracking

### 4. Time & Attendance
- **Functionality:**
  - Daily clock in/out
  - Overtime tracking
  - Biometric integration
  - Attendance exceptions
  - Monthly attendance reports
  - Shift management

### 5. Leave Management
- **Functionality:**
  - Leave request submission
  - Multi-level approval workflow
  - Leave balance tracking
  - Leave policy configuration
  - Carry-over management
  - Leave calendar view
  - Integration with payroll

### 6. Payroll Processing
- **Functionality:**
  - Salary structure definition
  - Monthly payroll cycle
  - Tax calculations (income tax, social security)
  - Deduction processing
  - Bonus and incentive management
  - Payslip generation
  - Bank integration for salary disbursement
  - Compliance reporting (PAYE, POPIA)

### 7. Performance Management
- **Functionality:**
  - OKR creation and tracking
  - Performance review cycles
  - 360-degree feedback collection
  - Performance rating
  - Succession planning
  - Promotion recommendations

### 8. Training & Development
- **Functionality:**
  - Course catalog
  - Learning path creation
  - Employee training assignments
  - Training completion tracking
  - Certification management
  - Integration with LMS platforms
  - Training ROI analysis

### 9. Exit & Offboarding
- **Functionality:**
  - Resignation acceptance
  - Exit interview scheduling
  - Asset recovery tracking
  - Final settlement calculation
  - Reference verification
  - Employee data archival

### 10. Audit, Reporting & Analytics
- **Functionality:**
  - Compliance audit logs
  - HR analytics dashboards
  - Payroll reports
  - Compliance reports
  - Custom report builder
  - Data export capabilities

### 11. Employee Self-Service Portal
- **Functionality:**
  - Profile management
  - Leave request submission
  - Payslip viewing
  - Attendance viewing
  - Learning progress tracking
  - Raise requests
  - Grievance submission

### 12. Manager Dashboard
- **Functionality:**
  - Team overview
  - Leave approvals
  - Performance review management
  - Recruitment pipeline
  - Team analytics
  - Goal tracking

---

## Technology Stack

### Backend

| Component | Technology | Version |
|-----------|-----------|---------|
| **Runtime** | .NET | 8.0 |
| **Language** | C# | 12 |
| **Framework** | ASP.NET Core | 8.0 |
| **ORM** | Entity Framework Core | 8.0 |
| **API** | REST (OpenAPI/Swagger) | 3.0 |
| **Authentication** | IdentityServer4 / Azure AD | Latest |
| **Caching** | Redis | 7.0+ |
| **Message Queue** | RabbitMQ | 3.12+ |
| **Logging** | Serilog | Latest |
| **Database** | SQL Server | 2022+ |
| **Testing** | xUnit, Moq | Latest |

### Frontend

| Component | Technology | Version |
|-----------|-----------|---------|
| **Runtime** | Node.js | 20 LTS |
| **Framework** | Express.js | 4.18+ |
| **View Engine** | EJS/Handlebars | Latest |
| **Frontend Library** | React / Vue.js | 18+/3.3+ |
| **Styling** | TailwindCSS | 3.3+ |
| **HTTP Client** | Axios | 1.4+ |
| **Form Validation** | Formik/React Hook Form | Latest |
| **State Management** | Redux/Pinia | Latest |
| **Accessibility** | ARIA, wcag2aa | Standard |
| **Testing** | Jest, React Testing Library | Latest |

### Infrastructure

| Component | Technology | Purpose |
|-----------|-----------|---------|
| **API Gateway** | .NET 8 Custom | Request routing, authentication |
| **Service Discovery** | Consul/Built-in | Service registration |
| **Container** | Docker | Containerization |
| **Orchestration** | Kubernetes | Production orchestration |
| **CI/CD** | Azure DevOps/GitHub Actions | Continuous integration |
| **Monitoring** | Application Insights/ELK | Performance monitoring |
| **Environment** | Azure/Docker Compose | Dev/Staging/Prod |

---

## Database Design

### Shared Entities

#### Users Table
```sql
CREATE TABLE Users (
    UserId INT PRIMARY KEY IDENTITY(1,1),
    Email NVARCHAR(255) UNIQUE NOT NULL,
    FirstName NVARCHAR(100) NOT NULL,
    LastName NVARCHAR(100) NOT NULL,
    PasswordHash NVARCHAR(MAX),
    IsActive BIT NOT NULL DEFAULT 1,
    LastLogin DATETIME,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME,
    CreatedBy INT,
    UpdatedBy INT
);
```

#### Roles Table
```sql
CREATE TABLE Roles (
    RoleId INT PRIMARY KEY IDENTITY(1,1),
    RoleName NVARCHAR(100) UNIQUE NOT NULL,
    Description NVARCHAR(500),
    IsActive BIT NOT NULL DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETUTCDATE()
);
```

#### Permissions Table
```sql
CREATE TABLE Permissions (
    PermissionId INT PRIMARY KEY IDENTITY(1,1),
    PermissionCode NVARCHAR(100) UNIQUE NOT NULL,
    Description NVARCHAR(500),
    Module NVARCHAR(50)
);
```

#### User Roles & Permissions
```sql
CREATE TABLE UserRoles (
    UserRoleId INT PRIMARY KEY IDENTITY(1,1),
    UserId INT NOT NULL,
    RoleId INT NOT NULL,
    FOREIGN KEY (UserId) REFERENCES Users(UserId),
    FOREIGN KEY (RoleId) REFERENCES Roles(RoleId),
    UNIQUE(UserId, RoleId)
);

CREATE TABLE RolePermissions (
    RolePermissionId INT PRIMARY KEY IDENTITY(1,1),
    RoleId INT NOT NULL,
    PermissionId INT NOT NULL,
    FOREIGN KEY (RoleId) REFERENCES Roles(RoleId),
    FOREIGN KEY (PermissionId) REFERENCES Permissions(PermissionId)
);
```

#### Audit Log Table
```sql
CREATE TABLE AuditLogs (
    AuditLogId BIGINT PRIMARY KEY IDENTITY(1,1),
    UserId INT,
    Module NVARCHAR(50) NOT NULL,
    Action NVARCHAR(50) NOT NULL,
    EntityType NVARCHAR(100),
    EntityId INT,
    OldValue NVARCHAR(MAX),
    NewValue NVARCHAR(MAX),
    IPAddress NVARCHAR(50),
    Timestamp DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (UserId) REFERENCES Users(UserId)
);
```

### Service-Specific Schemas

Each microservice maintains its own database schema with domain-specific tables.

**Example - Employee Service:**
```sql
CREATE SCHEMA Employee;

CREATE TABLE Employee.Employees (
    EmployeeId INT PRIMARY KEY IDENTITY(1,1),
    UserId INT UNIQUE,
    EmployeeCode NVARCHAR(20) UNIQUE NOT NULL,
    FirstName NVARCHAR(100) NOT NULL,
    LastName NVARCHAR(100) NOT NULL,
    Email NVARCHAR(255) UNIQUE NOT NULL,
    PhoneNumber NVARCHAR(20),
    DateOfBirth DATE,
    Gender NVARCHAR(10),
    NationalId NVARCHAR(50),
    Address NVARCHAR(255),
    City NVARCHAR(50),
    State NVARCHAR(50),
    ZipCode NVARCHAR(20),
    Country NVARCHAR(50),
    DepartmentId INT,
    DesignationId INT,
    ManagerId INT,
    DateOfJoining DATE NOT NULL,
    EmploymentType NVARCHAR(20),
    Status NVARCHAR(20) DEFAULT 'Active',
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME,
    IsActive BIT DEFAULT 1
);

CREATE TABLE Employee.Departments (
    DepartmentId INT PRIMARY KEY IDENTITY(1,1),
    DepartmentName NVARCHAR(100) NOT NULL,
    Description NVARCHAR(500),
    ManagerId INT,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    IsActive BIT DEFAULT 1
);

CREATE TABLE Employee.Designations (
    DesignationId INT PRIMARY KEY IDENTITY(1,1),
    DesignationName NVARCHAR(100) NOT NULL,
    LevelId INT,
    SalaryMin DECIMAL(12,2),
    SalaryMax DECIMAL(12,2),
    CreatedAt DATETIME DEFAULT GETUTCDATE()
);
```

---

## API Standards

### RESTful Conventions

#### Naming Conventions
- **Base URL:** `https://api.hrims.com/v1`
- **Resources:** Plural nouns (e.g., `/employees`, `/leave-requests`)
- **Resource IDs:** Integer or UUID in path (e.g., `/employees/{id}`)
- **Query Parameters:** Filtering, sorting, pagination

#### HTTP Methods
```
GET    /employees              → List all employees (paginated)
GET    /employees/{id}         → Get specific employee
POST   /employees              → Create new employee
PUT    /employees/{id}         → Update employee
DELETE /employees/{id}         → Delete employee
PATCH  /employees/{id}         → Partial update
```

#### Request Format
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@company.com",
  "departmentId": 1,
  "dateOfJoining": "2025-01-15"
}
```

#### Response Format
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Operation successful",
  "data": {
    "employeeId": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@company.com"
  },
  "timestamp": "2025-01-15T10:30:00Z"
}
```

#### Error Response Format
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Email is already in use"
    }
  ],
  "timestamp": "2025-01-15T10:30:00Z"
}
```

#### Pagination
```
GET /employees?page=1&pageSize=20&sortBy=lastName&sortOrder=asc
```

Response includes metadata:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "totalRecords": 150,
    "totalPages": 8
  }
}
```

### API Documentation
- **Tool:** OpenAPI (Swagger) 3.0
- **Endpoint:** `/swagger/ui` for interactive documentation
- **Format:** YAML/JSON specification

---

## Security & Compliance

### Authentication

#### OAuth 2.0 / OpenID Connect
- **Flow:** Authorization Code with PKCE for web applications
- **Scopes:** `read:profile`, `write:profile`, `read:leave`, `write:leave`, etc.
- **Token Type:** JWT (JSON Web Tokens)
- **Token Expiry:** Access token 1 hour, Refresh token 30 days

#### SSO Integration
- **Supported:** Azure AD, Okta, Auth0
- **Implementation:** IdentityServer4 as identity provider
- **Federation:** SAML 2.0 for enterprise SSO

#### Multi-Factor Authentication (MFA)
- **Methods:**
  - TOTP (Time-based One-Time Password)
  - SMS verification
  - Email verification
  - Windows Hello
- **Enforcement:** Required for admin roles, optional for employees

### Authorization

#### Role-Based Access Control (RBAC)

**Roles:**
1. **System Administrator**
   - Full system access
   - User and role management
   - System configuration

2. **HR Administrator**
   - Employee data management
   - Recruitment management
   - Leave and payroll processing
   - Report generation

3. **HR Manager**
   - Limited employee access
   - Leave approval
   - Performance review

4. **Manager/Team Lead**
   - Team member access
   - Leave approval for team
   - Performance review of team

5. **Payroll Officer**
   - Payroll cycle processing
   - Salary adjustments
   - Tax compliance

6. **Employee**
   - Self-service functions
   - Leave request submission
   - Profile viewing

#### Permission Model
```
Module.Action:SubAction

Examples:
- employee.read
- employee.create
- employee.update
- employee.delete
- leave.read
- leave.create.own
- leave.create.team
- leave.approve
- payroll.read
- payroll.process
```

### Data Protection

#### Encryption

**At Rest:**
- SQL Server Transparent Data Encryption (TDE)
- Redis encrypted persistence
- Sensitive data fields encrypted (SSN, bank details)

**In Transit:**
- TLS 1.3 for all API communications
- HTTPS everywhere
- Certificate pinning for mobile apps

**Specific Fields Encrypted:**
- National ID / SSN
- Bank account numbers
- Salary information
- Password hashes (bcrypt/Argon2)

#### Data Masking
- PII in logs and reports should be masked
- Employee data access logged and audited
- Salary information restricted to authorized roles

### Compliance

#### POPIA (Protection of Personal Information Act)
- **Data Minimization:** Collect only necessary data
- **Purpose Limitation:** Use data only for stated purposes
- **Accountability:** Audit trails for all data access
- **Consent Management:** Track consent for data processing
- **Data Subject Rights:** Right to access, rectification, erasure

#### GDPR (General Data Protection Regulation)
- **Right to Access:** Employees can export personal data
- **Right to Erasure:** Support data deletion (with retention policies)
- **Right to Portability:** Export data in standard formats
- **DPA:** Data Processing Agreements with third parties
- **Breach Notification:** 72-hour breach reporting

#### ISO 27001 (Information Security)
- **Access Control:** Role-based access, principle of least privilege
- **Incident Management:** Incident response procedures
- **Audit Logging:** Comprehensive audit trails
- **Business Continuity:** Backup and disaster recovery
- **Vendor Management:** Third-party security assessment

### API Security

#### Rate Limiting
- Global limit: 1000 requests/hour per API key
- User-specific limit: 100 requests/minute
- Response: `429 Too Many Requests`

#### Input Validation
- All inputs validated server-side
- SQL injection prevention via parameterized queries
- XSS prevention via output encoding
- CORS restrictions based on origin

#### CORS Policy
```
Allowed Origins: https://app.hrims.com, https://admin.hrims.com
Allowed Methods: GET, POST, PUT, DELETE, PATCH
Allowed Headers: Content-Type, Authorization
Credentials: true
```

### Audit Logging

#### Audit Events
All sensitive operations logged:
- User login/logout
- Data creation, modification, deletion
- Role/permission changes
- Payroll processing
- Report generation
- Leave approvals
- Performance reviews

#### Audit Log Entry
```json
{
  "auditId": 12345,
  "timestamp": "2025-01-15T10:30:00Z",
  "userId": 101,
  "userName": "john.doe@company.com",
  "action": "UPDATE",
  "module": "EMPLOYEE",
  "entityType": "Employee",
  "entityId": 205,
  "changes": {
    "departmentId": { "oldValue": 1, "newValue": 2 }
  },
  "ipAddress": "192.168.1.100",
  "userAgent": "Mozilla/5.0..."
}
```

---

## Workflows

### 1. Hiring and Onboarding Workflow

```
┌─────────────────────────────────────────────────────────────┐
│ STEP 1: Job Posting                                         │
├─────────────────────────────────────────────────────────────┤
│ - HR posts job on internal portal and external job sites    │
│ - Auto-sync with recruitment service                        │
│ - Status: Published                                         │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 2: Applicant Screening                                 │
├─────────────────────────────────────────────────────────────┤
│ - Candidates apply via portal                               │
│ - AI-assisted CV screening (skill matching)                 │
│ - HR reviews and shortlists                                 │
│ - Status: Shortlisted / Rejected                            │
│ - Notify: Candidates via email                              │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 3: Interview Scheduling                                │
├─────────────────────────────────────────────────────────────┤
│ - HR sends interview invites to shortlisted candidates      │
│ - Calendar sync (Outlook/Gmail)                             │
│ - Interview round tracking (Technical, HR, Final)           │
│ - Status: Interview Scheduled                               │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 4: Offer Generation                                    │
├─────────────────────────────────────────────────────────────┤
│ - Selected candidate identified                             │
│ - Offer letter generated (salary, benefits)                 │
│ - E-signature via DocuSign/AdobeSign                        │
│ - Status: Offer Extended                                    │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 5: Pre-Onboarding                                      │
├─────────────────────────────────────────────────────────────┤
│ - Offer accepted                                            │
│ - Send onboarding forms (I-9, tax forms, NDA)               │
│ - Background check initiation                               │
│ - Equipment order (laptop, phone, etc.)                     │
│ - Status: Offer Accepted                                    │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 6: First Day Onboarding                                │
├─────────────────────────────────────────────────────────────┤
│ - Employee account creation                                 │
│ - Access provisioning (AD, systems, facilities)             │
│ - Hardware allocation                                       │
│ - Welcome email and orientation                             │
│ - Buddy assignment                                          │
│ - Status: Active Employee                                   │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 7: 90-Day Onboarding                                   │
├─────────────────────────────────────────────────────────────┤
│ - Training schedule tracking                                │
│ - Check-ins with buddy and manager                          │
│ - 30-60-90 day reviews                                      │
│ - Probation period management                               │
│ - Status: Probation                                         │
└─────────────────────────────────────────────────────────────┘
```

### 2. Leave Request & Approval Workflow

```
┌─────────────────────────────────────────────────────────────┐
│ STEP 1: Leave Balance Check                                 │
├─────────────────────────────────────────────────────────────┤
│ - Employee views available balance                          │
│ - Leave balance = Allocated - Used - Pending                │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 2: Leave Request Submission                            │
├─────────────────────────────────────────────────────────────┤
│ - Employee fills leave form                                 │
│ - Validation: Date range, balance, conflicts                │
│ - Can attach documents (medical, etc.)                      │
│ - Status: Submitted                                         │
│ - Notify: Manager                                           │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 3: Manager Approval                                    │
├─────────────────────────────────────────────────────────────┤
│ - Manager reviews in dashboard                              │
│ - Check team coverage                                       │
│ - Approve or Reject with reason                             │
│ - Status: Approved / Rejected                               │
│ - Notify: Employee                                          │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 4: HR Final Review (Optional)                          │
├─────────────────────────────────────────────────────────────┤
│ - HR verifies compliance (carry-over, balance)              │
│ - Updates payroll system                                    │
│ - Status: Confirmed                                         │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 5: Leave Attendance Tracking                           │
├─────────────────────────────────────────────────────────────┤
│ - System marks as leave during specified dates              │
│ - Attendance shows as "Leave"                               │
│ - Affects payroll processing                                │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 6: Leave Settlement                                    │
├─────────────────────────────────────────────────────────────┤
│ - Unused leave carry-over (per policy)                      │
│ - Encashment on exit                                        │
│ - Annual reset                                              │
└─────────────────────────────────────────────────────────────┘
```

### 3. Performance Review Cycle Workflow

```
┌─────────────────────────────────────────────────────────────┐
│ STEP 1: Review Cycle Setup                                  │
├─────────────────────────────────────────────────────────────┤
│ - HR defines review period (Jan-Dec)                        │
│ - Select review template                                    │
│ - Assign reviewers (Manager, Peer, Direct Report)           │
│ - Status: Cycle Created                                     │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 2: OKR Definition                                      │
├─────────────────────────────────────────────────────────────┤
│ - Employee sets objectives for period                       │
│ - Manager reviews and aligns with department OKRs           │
│ - Mutual agreement on goals                                 │
│ - Status: Goals Set                                         │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 3: Mid-Year Check-in                                   │
├─────────────────────────────────────────────────────────────┤
│ - Employee provides progress update                         │
│ - Manager provides feedback                                 │
│ - Adjustment to goals if needed                             │
│ - Status: Mid-year Review Complete                          │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 4: 360-Degree Feedback Collection                      │
├─────────────────────────────────────────────────────────────┤
│ - Manager, peers, direct reports provide feedback           │
│ - Anonymous survey responses                                │
│ - Deadline: 2 weeks for responses                           │
│ - Status: Feedback Collected                                │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 5: Performance Review Completion                       │
├─────────────────────────────────────────────────────────────┤
│ - Employee writes self-assessment                           │
│ - Manager completes evaluation                              │
│ - Rating: Exceeds / Meets / Needs Improvement               │
│ - Promotion/Salary adjustment recommendation                │
│ - Status: Review Submitted                                  │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 6: Review Discussion                                   │
├─────────────────────────────────────────────────────────────┤
│ - Manager meets with employee                               │
│ - Review rating and feedback                                │
│ - Set development goals                                     │
│ - Discuss career progression                                │
│ - Status: Discussion Complete                               │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 7: HR Approval & Documentation                         │
├─────────────────────────────────────────────────────────────┤
│ - HR reviews for consistency                                │
│ - Calibration across departments                            │
│ - Document review outcomes                                  │
│ - Update personnel file                                     │
│ - Status: Review Finalized                                  │
└─────────────────────────────────────────────────────────────┘
```

### 4. Resignation & Deactivation Workflow

```
┌─────────────────────────────────────────────────────────────┐
│ STEP 1: Resignation Submission                              │
├─────────────────────────────────────────────────────────────┤
│ - Employee submits resignation via portal                   │
│ - Specify last working day                                  │
│ - Upload resignation letter                                 │
│ - Status: Resignation Pending                               │
│ - Notify: Manager and HR                                    │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 2: HR Review & Acceptance                              │
├─────────────────────────────────────────────────────────────┤
│ - HR reviews resignation                                    │
│ - Check notice period compliance                            │
│ - Accept or request modification                            │
│ - Status: Resignation Accepted                              │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 3: Exit Interview Scheduling                           │
├─────────────────────────────────────────────────────────────┤
│ - HR schedules exit interview                               │
│ - Prepare exit interview questionnaire                      │
│ - Conduct interview                                         │
│ - Document feedback                                         │
│ - Status: Exit Interview Complete                           │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 4: Asset Recovery Checklist                            │
├─────────────────────────────────────────────────────────────┤
│ - IT: Recover laptop, phone, accessories                    │
│ - Finance: Collect company cards, access cards              │
│ - HR: Collect ID, parking pass                              │
│ - Facilities: Key return, office access revocation          │
│ - Status: Assets Recovered                                  │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 5: Final Settlement Calculation                        │
├─────────────────────────────────────────────────────────────┤
│ - Calculate final salary                                    │
│ - Leave encashment (unused leaves)                          │
│ - Bonus calculation (if due)                                │
│ - Deductions: Loans, advances, damages                      │
│ - Tax calculation on final settlement                       │
│ - Status: Settlement Calculated                             │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 6: System Access Deactivation                          │
├─────────────────────────────────────────────────────────────┤
│ - Disable AD account                                        │
│ - Revoke system access (applications, database)             │
│ - Remove from distribution lists                            │
│ - Archive email (if applicable)                             │
│ - Status: Access Revoked                                    │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 7: Final Payroll Processing                            │
├─────────────────────────────────────────────────────────────┤
│ - Process final payroll                                     │
│ - Update PAYE/Tax compliance records                        │
│ - Generate final payslip and settlement certificate         │
│ - Arrange salary disbursement                               │
│ - Status: Final Settlement Processed                        │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 8: Post-Exit Activities                                │
├─────────────────────────────────────────────────────────────┤
│ - Reference verification                                    │
│ - Full/Final settlement payment                             │
│ - Full and Final letter issuance                            │
│ - Employee record archived                                  │
│ - Status: Offboarding Complete                              │
└─────────────────────────────────────────────────────────────┘
```

### 5. Monthly Payroll Cycle Workflow

```
┌─────────────────────────────────────────────────────────────┐
│ STEP 1: Payroll Setup & Configuration                       │
├─────────────────────────────────────────────────────────────┤
│ - Define payroll date (e.g., Last Friday of month)          │
│ - Get attendance/leave data from Time & Attendance service  │
│ - Retrieve salary structures from Employee service          │
│ - Status: Data Collected                                    │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 2: Salary Calculation                                  │
├─────────────────────────────────────────────────────────────┤
│ - Calculate basic salary                                    │
│ - Add allowances (HRA, DA, etc.)                            │
│ - Add overtime/bonus if applicable                          │
│ - Calculate gross salary                                    │
│ - Status: Gross Calculated                                  │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 3: Deduction Calculation                               │
├─────────────────────────────────────────────────────────────┤
│ - Income Tax (based on slabs)                               │
│ - Employee Social Security                                  │
│ - Professional Tax                                          │
│ - Insurance deductions                                      │
│ - Loan EMI deductions                                       │
│ - Advances deductions                                       │
│ - Calculate net deductions                                  │
│ - Status: Deductions Calculated                             │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 4: Employer Contributions                              │
├─────────────────────────────────────────────────────────────┤
│ - Employer Social Security Contribution                     │
│ - Employer Insurance Premium                                │
│ - Pension Fund Contribution                                 │
│ - Calculate total employer cost                             │
│ - Status: Employer Contributions Calculated                 │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 5: Payroll Review & Approval                           │
├─────────────────────────────────────────────────────────────┤
│ - Payroll officer reviews calculations                      │
│ - Verify against previous month                             │
│ - Check for anomalies                                       │
│ - Approve payroll                                           │
│ - Status: Payroll Approved                                  │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 6: Payslip Generation                                  │
├─────────────────────────────────────────────────────────────┤
│ - Generate payslips for all employees                       │
│ - Include calculation breakdown                             │
│ - Make available in employee portal                         │
│ - Email payslips to employees                               │
│ - Status: Payslips Generated                                │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 7: Salary Disbursement                                 │
├─────────────────────────────────────────────────────────────┤
│ - Create bank file (ACH/NEFT format)                        │
│ - Submit to bank for processing                             │
│ - Monitor bank confirmation                                 │
│ - Update payment status                                     │
│ - Status: Salary Disbursed                                  │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 8: Compliance Reporting                                │
├─────────────────────────────────────────────────────────────┤
│ - Generate PAYE reporting (tax authority)                   │
│ - Social security reports                                   │
│ - Audit trail logging                                       │
│ - Compliance verification                                   │
│ - Status: Reports Generated                                 │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│ STEP 9: Post-Payroll Processing                             │
├─────────────────────────────────────────────────────────────┤
│ - Archive payroll records                                   │
│ - Update employee records                                   │
│ - Generate analytics for management                         │
│ - Close payroll cycle                                       │
│ - Status: Payroll Cycle Complete                            │
└─────────────────────────────────────────────────────────────┘
```

---

## Development Guidelines

### Code Organization

#### Backend (C# .NET 8)
```
HRSystem.Backend/
├── HRSystem.ApiGateway/           # API Gateway microservice
│   ├── Controllers/
│   ├── Middleware/
│   ├── appsettings.json
│   └── Program.cs
├── HRSystem.Services/
│   ├── EmployeeService/
│   │   ├── Controllers/
│   │   ├── Services/
│   │   ├── Models/
│   │   ├── Data/
│   │   │   ├── EmployeeDbContext.cs
│   │   │   └── Migrations/
│   │   └── Program.cs
│   ├── LeaveService/
│   ├── PayrollService/
│   └── [Other Services]/
├── HRSystem.Shared/               # Shared libraries
│   ├── DTOs/
│   ├── Entities/
│   ├── Utilities/
│   ├── Constants/
│   └── Interfaces/
├── HRSystem.Infrastructure/       # Infrastructure code
│   ├── Authentication/
│   ├── Authorization/
│   ├── Messaging/
│   ├── Caching/
│   └── Logging/
└── HRSystem.Tests/
    ├── UnitTests/
    ├── IntegrationTests/
    └── E2ETests/
```

#### Frontend (Node Express)
```
HRSystem.Frontend/
├── src/
│   ├── pages/                     # Page components
│   │   ├── Dashboard/
│   │   ├── Employees/
│   │   ├── Recruitment/
│   │   ├── Leave/
│   │   ├── Payroll/
│   │   └── Settings/
│   ├── components/                # Reusable components
│   │   ├── Common/
│   │   ├── Forms/
│   │   ├── Tables/
│   │   └── Charts/
│   ├── services/                  # API clients
│   │   ├── employeeService.js
│   │   ├── leaveService.js
│   │   └── [Other Services]/
│   ├── utils/                     # Utility functions
│   │   ├── validators.js
│   │   ├── formatters.js
│   │   └── storage.js
│   ├── styles/                    # CSS/SCSS files
│   ├── middleware/                # Express middleware
│   ├── views/                     # EJS/Handlebars templates
│   ├── public/                    # Static assets
│   └── app.js                     # Express app setup
├── .env.example
├── package.json
└── docker-compose.yml
```

### Development Best Practices

#### C# Naming Conventions
- **Classes:** PascalCase (`EmployeeService`, `PayrollProcessor`)
- **Methods:** PascalCase (`GetEmployeeById`, `ProcessPayroll`)
- **Variables:** camelCase (`employeeCount`, `departmentName`)
- **Constants:** UPPER_SNAKE_CASE (`MAX_PAYLOAD_SIZE`, `DEFAULT_TIMEOUT`)
- **Private Members:** `_privateMember`
- **Interfaces:** `IService` prefix

#### JavaScript Naming Conventions
- **Files:** kebab-case (`employee-service.js`, `leave-form.js`)
- **Directories:** kebab-case (`api-clients`, `ui-components`)
- **Functions:** camelCase (`getEmployeeData`, `formatDate`)
- **Classes:** PascalCase (`EmployeeForm`, `LeaveService`)
- **Constants:** UPPER_SNAKE_CASE (`API_TIMEOUT`, `MAX_RETRIES`)

#### Code Quality Standards
- **Commenting:** Meaningful comments for complex logic
- **DRY Principle:** Avoid code duplication
- **SOLID Principles:** Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion
- **Error Handling:** Comprehensive try-catch with meaningful error messages
- **Logging:** Use structured logging for debugging
- **Testing:** Minimum 80% code coverage

#### Database Best Practices
- **Foreign Keys:** Define relationships with ON DELETE constraints
- **Indexes:** Index frequently queried columns
- **Stored Procedures:** For complex business logic
- **Transactions:** Ensure data consistency
- **Migrations:** Use EF Core migrations for schema changes

### Testing Strategy

#### Unit Tests
```
- Test individual methods/functions
- Mock external dependencies
- Framework: xUnit (Backend), Jest (Frontend)
- Naming: `TestMethodName_Scenario_ExpectedResult`
```

#### Integration Tests
```
- Test service-to-service communication
- Test database interactions
- Framework: xUnit + WebApplicationFactory (Backend)
```

#### End-to-End Tests
```
- Test complete workflows
- Framework: Cypress/Playwright (Frontend)
- Example: Employee creation → Leave request → Approval
```

### CI/CD Pipeline

#### GitHub Actions / Azure DevOps
```
1. Trigger: Push to main/develop branches
2. Build: Compile code, run linters
3. Test: Run unit, integration tests
4. Security: Code scanning, dependency check
5. Build Artifacts: Docker images, packages
6. Deploy: To Dev → Staging → Production
7. Post-Deploy: Smoke tests, monitoring
```

### Environment Configuration

#### Development
- Local SQL Server or Docker SQL
- Local Redis instance
- Mock external APIs
- Debug logging enabled

#### Staging
- Staging SQL Server
- Staging Redis
- Real external API connections
- Integrated logging
- Performance testing

#### Production
- Production SQL Server (HA/DR)
- Production Redis cluster
- Production external APIs
- Audit logging enabled
- Performance monitoring active

---

## References & Standards

### Code Review Checklist
- [ ] Code follows naming conventions
- [ ] Comments are meaningful and updated
- [ ] Error handling is comprehensive
- [ ] No hardcoded values (use config)
- [ ] Security best practices followed
- [ ] Tests included and passing
- [ ] No code duplication
- [ ] Performance optimizations considered

### Documentation Requirements
- [ ] API endpoints documented in Swagger
- [ ] Complex algorithms explained
- [ ] Configuration options documented
- [ ] Deployment steps documented
- [ ] Troubleshooting guide included

---

**Document Version:** 1.0  
**Last Updated:** January 2025  
**Owner:** HR System Team
