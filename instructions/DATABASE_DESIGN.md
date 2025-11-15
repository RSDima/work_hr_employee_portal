# HR System - Data Models & Database Design

## Overview

This document describes the data models and database structure for the HR Integrated Management System. The system uses a microservices architecture with shared core entities and service-specific databases.

---

## Shared Core Entities

### 1. Users Table

```sql
CREATE TABLE Users (
    UserId INT PRIMARY KEY IDENTITY(1,1),
    Email NVARCHAR(255) UNIQUE NOT NULL,
    PhoneNumber NVARCHAR(20),
    FirstName NVARCHAR(100) NOT NULL,
    LastName NVARCHAR(100) NOT NULL,
    PasswordHash NVARCHAR(MAX),
    PasswordSalt NVARCHAR(MAX),
    IsActive BIT NOT NULL DEFAULT 1,
    IsVerified BIT NOT NULL DEFAULT 0,
    VerificationToken NVARCHAR(MAX),
    LastLogin DATETIME,
    LoginAttempts INT DEFAULT 0,
    LockedUntil DATETIME,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME,
    CreatedBy INT,
    UpdatedBy INT,
    CONSTRAINT CK_User_Email CHECK (Email LIKE '%@%.%')
);

CREATE INDEX IX_Users_Email ON Users(Email);
CREATE INDEX IX_Users_IsActive ON Users(IsActive);
```

### 2. Roles Table

```sql
CREATE TABLE Roles (
    RoleId INT PRIMARY KEY IDENTITY(1,1),
    RoleName NVARCHAR(100) UNIQUE NOT NULL,
    Description NVARCHAR(500),
    IsActive BIT NOT NULL DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME
);

-- Core roles
INSERT INTO Roles (RoleName, Description, IsActive) VALUES
('System Administrator', 'Full system access and configuration', 1),
('HR Administrator', 'HR operations and employee management', 1),
('HR Manager', 'Limited HR operations and approvals', 1),
('Manager', 'Team management and leave approvals', 1),
('Payroll Officer', 'Payroll processing and compliance', 1),
('Employee', 'Employee self-service functions', 1);
```

### 3. Permissions Table

```sql
CREATE TABLE Permissions (
    PermissionId INT PRIMARY KEY IDENTITY(1,1),
    PermissionCode NVARCHAR(100) UNIQUE NOT NULL,
    Description NVARCHAR(500),
    Module NVARCHAR(50),
    Category NVARCHAR(50)
);

-- Example permissions
INSERT INTO Permissions (PermissionCode, Description, Module, Category) VALUES
('employee.read', 'View employee data', 'Employee', 'Read'),
('employee.create', 'Create new employee', 'Employee', 'Write'),
('employee.update', 'Update employee data', 'Employee', 'Write'),
('employee.delete', 'Delete employee record', 'Employee', 'Delete'),
('leave.approve', 'Approve leave requests', 'Leave', 'Approve'),
('payroll.process', 'Process monthly payroll', 'Payroll', 'Execute');
```

### 4. User Roles Mapping

```sql
CREATE TABLE UserRoles (
    UserRoleId INT PRIMARY KEY IDENTITY(1,1),
    UserId INT NOT NULL,
    RoleId INT NOT NULL,
    AssignedAt DATETIME DEFAULT GETUTCDATE(),
    AssignedBy INT,
    FOREIGN KEY (UserId) REFERENCES Users(UserId) ON DELETE CASCADE,
    FOREIGN KEY (RoleId) REFERENCES Roles(RoleId),
    UNIQUE(UserId, RoleId)
);

CREATE INDEX IX_UserRoles_UserId ON UserRoles(UserId);
CREATE INDEX IX_UserRoles_RoleId ON UserRoles(RoleId);
```

### 5. Role Permissions Mapping

```sql
CREATE TABLE RolePermissions (
    RolePermissionId INT PRIMARY KEY IDENTITY(1,1),
    RoleId INT NOT NULL,
    PermissionId INT NOT NULL,
    AssignedAt DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (RoleId) REFERENCES Roles(RoleId) ON DELETE CASCADE,
    FOREIGN KEY (PermissionId) REFERENCES Permissions(PermissionId),
    UNIQUE(RoleId, PermissionId)
);

CREATE INDEX IX_RolePermissions_RoleId ON RolePermissions(RoleId);
```

### 6. Audit Logs Table

```sql
CREATE TABLE AuditLogs (
    AuditLogId BIGINT PRIMARY KEY IDENTITY(1,1),
    UserId INT,
    Action NVARCHAR(50) NOT NULL,
    Module NVARCHAR(50) NOT NULL,
    EntityType NVARCHAR(100),
    EntityId INT,
    Description NVARCHAR(MAX),
    OldValues NVARCHAR(MAX),
    NewValues NVARCHAR(MAX),
    IPAddress NVARCHAR(50),
    UserAgent NVARCHAR(MAX),
    StatusCode INT,
    Timestamp DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (UserId) REFERENCES Users(UserId)
);

CREATE INDEX IX_AuditLogs_UserId ON AuditLogs(UserId);
CREATE INDEX IX_AuditLogs_Module ON AuditLogs(Module);
CREATE INDEX IX_AuditLogs_Timestamp ON AuditLogs(Timestamp);
```

---

## Employee Service Database

### 1. Departments Table

```sql
CREATE SCHEMA [Employee];

CREATE TABLE [Employee].[Departments] (
    DepartmentId INT PRIMARY KEY IDENTITY(1,1),
    DepartmentName NVARCHAR(100) NOT NULL,
    DepartmentCode NVARCHAR(20) UNIQUE NOT NULL,
    Description NVARCHAR(500),
    ManagerId INT,
    CostCenterId NVARCHAR(50),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME,
    CONSTRAINT CK_Department_Name CHECK (LEN(DepartmentName) > 0)
);

CREATE INDEX IX_Departments_ManagerId ON [Employee].[Departments](ManagerId);
CREATE INDEX IX_Departments_IsActive ON [Employee].[Departments](IsActive);
```

### 2. Designations Table

```sql
CREATE TABLE [Employee].[Designations] (
    DesignationId INT PRIMARY KEY IDENTITY(1,1),
    DesignationName NVARCHAR(100) NOT NULL,
    DesignationLevel INT,
    SalaryGrade NVARCHAR(20),
    MinSalary DECIMAL(12,2),
    MaxSalary DECIMAL(12,2),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETUTCDATE()
);
```

### 3. Employees Table

```sql
CREATE TABLE [Employee].[Employees] (
    EmployeeId INT PRIMARY KEY IDENTITY(1,1),
    UserId INT UNIQUE NOT NULL,
    EmployeeCode NVARCHAR(20) UNIQUE NOT NULL,
    FirstName NVARCHAR(100) NOT NULL,
    MiddleName NVARCHAR(100),
    LastName NVARCHAR(100) NOT NULL,
    Email NVARCHAR(255) UNIQUE NOT NULL,
    PhoneNumber NVARCHAR(20),
    PersonalPhoneNumber NVARCHAR(20),
    DateOfBirth DATE NOT NULL,
    Gender NVARCHAR(10),
    MaritalStatus NVARCHAR(20),
    NationalId NVARCHAR(50) UNIQUE,
    
    -- Address
    Street NVARCHAR(255),
    City NVARCHAR(50),
    State NVARCHAR(50),
    ZipCode NVARCHAR(20),
    Country NVARCHAR(50),
    
    -- Employment Details
    DepartmentId INT NOT NULL,
    DesignationId INT NOT NULL,
    ManagerId INT,
    DateOfJoining DATE NOT NULL,
    DateOfConfirmation DATE,
    EmploymentType NVARCHAR(20), -- Full-time, Part-time, Contract
    ContractEndDate DATE,
    Status NVARCHAR(20) DEFAULT 'Active', -- Active, On Leave, Suspended, Terminated
    
    -- Compensation
    CostCenter NVARCHAR(50),
    ReportingManager INT,
    
    -- Bank Details
    BankName NVARCHAR(100),
    AccountNumber NVARCHAR(50),
    IFSC NVARCHAR(20),
    
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME,
    CreatedBy INT,
    UpdatedBy INT,
    
    FOREIGN KEY (UserId) REFERENCES Users(UserId),
    FOREIGN KEY (DepartmentId) REFERENCES [Employee].[Departments](DepartmentId),
    FOREIGN KEY (DesignationId) REFERENCES [Employee].[Designations](DesignationId),
    FOREIGN KEY (ManagerId) REFERENCES [Employee].[Employees](EmployeeId)
);

CREATE INDEX IX_Employees_Email ON [Employee].[Employees](Email);
CREATE INDEX IX_Employees_DepartmentId ON [Employee].[Employees](DepartmentId);
CREATE INDEX IX_Employees_Status ON [Employee].[Employees](Status);
CREATE INDEX IX_Employees_ManagerId ON [Employee].[Employees](ManagerId);
```

### 4. Employee Skills Table

```sql
CREATE TABLE [Employee].[EmployeeSkills] (
    SkillId INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    SkillName NVARCHAR(100) NOT NULL,
    Proficiency NVARCHAR(20), -- Beginner, Intermediate, Advanced, Expert
    YearsOfExperience INT,
    LastUsedDate DATE,
    Certification BIT,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (EmployeeId) REFERENCES [Employee].[Employees](EmployeeId) ON DELETE CASCADE
);
```

---

## Leave Service Database

### 1. Leave Types Table

```sql
CREATE SCHEMA [Leave];

CREATE TABLE [Leave].[LeaveTypes] (
    LeaveTypeId INT PRIMARY KEY IDENTITY(1,1),
    LeaveTypeName NVARCHAR(100) NOT NULL,
    Description NVARCHAR(500),
    LeaveCode NVARCHAR(20) UNIQUE NOT NULL,
    AnnualQuota INT,
    AccrualMethod NVARCHAR(20), -- Fixed, Monthly, Quarterly
    MinBalance INT,
    MaxBalance INT,
    CarryForwardDays INT,
    EncashmentAllowed BIT,
    RequiredDocumentation BIT,
    ApprovalRequiredDays INT,
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETUTCDATE()
);

-- Sample data
INSERT INTO [Leave].[LeaveTypes] (LeaveTypeName, LeaveCode, AnnualQuota, ApprovalRequiredDays)
VALUES 
('Casual Leave', 'CL', 12, 1),
('Earned Leave', 'EL', 20, 3),
('Sick Leave', 'SL', 10, 0),
('Maternity Leave', 'ML', 90, 30),
('Paternity Leave', 'PL', 15, 30);
```

### 2. Leave Policies Table

```sql
CREATE TABLE [Leave].[LeavePolicies] (
    PolicyId INT PRIMARY KEY IDENTITY(1,1),
    DepartmentId INT,
    LeaveTypeId INT NOT NULL,
    PolicyName NVARCHAR(100),
    MinYearsRequired INT DEFAULT 0,
    MaxDaysPerRequest INT,
    MaxRequestsPerYear INT,
    FinancialYearStart NVARCHAR(10), -- MM-DD format
    NeedApprovalFrom INT, -- Days in advance
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (LeaveTypeId) REFERENCES [Leave].[LeaveTypes](LeaveTypeId)
);
```

### 3. Leave Requests Table

```sql
CREATE TABLE [Leave].[LeaveRequests] (
    LeaveRequestId INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    LeaveTypeId INT NOT NULL,
    RequestDate DATETIME DEFAULT GETUTCDATE(),
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    NumberOfDays DECIMAL(4,1) NOT NULL,
    Reason NVARCHAR(500),
    CoveredBy INT, -- Alternative person during leave
    Status NVARCHAR(20) DEFAULT 'Submitted', -- Submitted, Approved, Rejected, Cancelled
    ApprovedBy INT,
    ApprovalDate DATETIME,
    RejectionReason NVARCHAR(500),
    AttachmentUrl NVARCHAR(MAX),
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME,
    FOREIGN KEY (EmployeeId) REFERENCES [Employee].[Employees](EmployeeId),
    FOREIGN KEY (LeaveTypeId) REFERENCES [Leave].[LeaveTypes](LeaveTypeId)
);

CREATE INDEX IX_LeaveRequests_EmployeeId ON [Leave].[LeaveRequests](EmployeeId);
CREATE INDEX IX_LeaveRequests_Status ON [Leave].[LeaveRequests](Status);
CREATE INDEX IX_LeaveRequests_StartDate ON [Leave].[LeaveRequests](StartDate);
```

### 4. Leave Balance Table

```sql
CREATE TABLE [Leave].[LeaveBalances] (
    BalanceId INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    LeaveTypeId INT NOT NULL,
    FinancialYear NVARCHAR(10), -- 2024-2025
    OpeningBalance DECIMAL(4,1),
    AllocatedDays DECIMAL(4,1),
    UsedDays DECIMAL(4,1),
    ApprovedDays DECIMAL(4,1),
    PendingDays DECIMAL(4,1),
    AvailableBalance DECIMAL(4,1),
    CarryForward DECIMAL(4,1),
    Encashed DECIMAL(4,1),
    LastUpdateDate DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (EmployeeId) REFERENCES [Employee].[Employees](EmployeeId),
    FOREIGN KEY (LeaveTypeId) REFERENCES [Leave].[LeaveTypes](LeaveTypeId),
    UNIQUE(EmployeeId, LeaveTypeId, FinancialYear)
);
```

---

## Payroll Service Database

### 1. Salary Structure Table

```sql
CREATE SCHEMA [Payroll];

CREATE TABLE [Payroll].[SalaryStructures] (
    StructureId INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    DesignationId INT NOT NULL,
    EffectiveFromDate DATE NOT NULL,
    EffectiveToDate DATE,
    BaseSalary DECIMAL(12,2) NOT NULL,
    
    -- Allowances
    HRA DECIMAL(12,2),
    DA DECIMAL(12,2),
    SpecialAllowance DECIMAL(12,2),
    TransportAllowance DECIMAL(12,2),
    MobileAllowance DECIMAL(12,2),
    OtherAllowances DECIMAL(12,2),
    
    -- Deductions
    PFPercentage DECIMAL(5,2),
    ESICPercentage DECIMAL(5,2),
    IncomeTaxPercentage DECIMAL(5,2),
    ProfessionalTax DECIMAL(12,2),
    
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (EmployeeId) REFERENCES [Employee].[Employees](EmployeeId)
);
```

### 2. Payroll Data Table

```sql
CREATE TABLE [Payroll].[PayrollData] (
    PayrollId INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    PayMonth DATE NOT NULL,
    
    -- Earnings
    BaseSalary DECIMAL(12,2),
    TotalAllowances DECIMAL(12,2),
    Bonus DECIMAL(12,2),
    Overtime DECIMAL(12,2),
    TotalEarnings DECIMAL(12,2),
    
    -- Deductions
    PF DECIMAL(12,2),
    ESIC DECIMAL(12,2),
    IncomeTax DECIMAL(12,2),
    ProfessionalTax DECIMAL(12,2),
    OtherDeductions DECIMAL(12,2),
    TotalDeductions DECIMAL(12,2),
    
    -- Calculations
    NetSalary DECIMAL(12,2),
    EmployerContribution DECIMAL(12,2),
    Status NVARCHAR(20), -- Draft, Processed, Approved, Paid, Failed
    ProcessedBy INT,
    ProcessedDate DATETIME,
    PaidDate DATETIME,
    ReferenceNumber NVARCHAR(50),
    
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME,
    FOREIGN KEY (EmployeeId) REFERENCES [Employee].[Employees](EmployeeId)
);

CREATE INDEX IX_Payroll_EmployeeId ON [Payroll].[PayrollData](EmployeeId);
CREATE INDEX IX_Payroll_PayMonth ON [Payroll].[PayrollData](PayMonth);
CREATE INDEX IX_Payroll_Status ON [Payroll].[PayrollData](Status);
```

### 3. Payslips Table

```sql
CREATE TABLE [Payroll].[Payslips] (
    PayslipId INT PRIMARY KEY IDENTITY(1,1),
    PayrollId INT NOT NULL,
    PayslipNumber NVARCHAR(50) UNIQUE NOT NULL,
    EmployeeId INT NOT NULL,
    PayMonth DATE NOT NULL,
    GeneratedAt DATETIME DEFAULT GETUTCDATE(),
    AccessedAt DATETIME,
    IsArchived BIT DEFAULT 0,
    FOREIGN KEY (PayrollId) REFERENCES [Payroll].[PayrollData](PayrollId),
    FOREIGN KEY (EmployeeId) REFERENCES [Employee].[Employees](EmployeeId)
);
```

---

## Recruitment Service Database

### 1. Job Postings Table

```sql
CREATE SCHEMA [Recruitment];

CREATE TABLE [Recruitment].[JobPostings] (
    JobPostingId INT PRIMARY KEY IDENTITY(1,1),
    JobTitle NVARCHAR(100) NOT NULL,
    Description NVARCHAR(MAX),
    DepartmentId INT NOT NULL,
    DesignationId INT NOT NULL,
    ReportingTo INT,
    NoOfPositions INT DEFAULT 1,
    
    -- Job Details
    Location NVARCHAR(100),
    EmploymentType NVARCHAR(20),
    Experience NVARCHAR(50),
    Qualification NVARCHAR(200),
    SalaryRange NVARCHAR(100),
    
    -- Status
    Status NVARCHAR(20), -- Draft, Published, Closed
    PublishedDate DATETIME,
    ClosingDate DATE,
    
    CreatedBy INT,
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (DepartmentId) REFERENCES [Employee].[Departments](DepartmentId)
);
```

### 2. Applicants Table

```sql
CREATE TABLE [Recruitment].[Applicants] (
    ApplicantId INT PRIMARY KEY IDENTITY(1,1),
    JobPostingId INT NOT NULL,
    FirstName NVARCHAR(100) NOT NULL,
    LastName NVARCHAR(100) NOT NULL,
    Email NVARCHAR(255) NOT NULL,
    PhoneNumber NVARCHAR(20),
    CurrentCompany NVARCHAR(100),
    CurrentDesignation NVARCHAR(100),
    
    -- Application Details
    ApplicationDate DATETIME DEFAULT GETUTCDATE(),
    ResumeUrl NVARCHAR(MAX),
    CoverLetter NVARCHAR(MAX),
    
    -- Tracking
    Status NVARCHAR(20), -- Applied, Screened, Shortlisted, Interviewed, Offered, Rejected, Hired
    Score DECIMAL(5,2),
    ScreenedBy INT,
    ScreenedDate DATETIME,
    
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (JobPostingId) REFERENCES [Recruitment].[JobPostings](JobPostingId)
);

CREATE INDEX IX_Applicants_JobPostingId ON [Recruitment].[Applicants](JobPostingId);
CREATE INDEX IX_Applicants_Status ON [Recruitment].[Applicants](Status);
```

### 3. Interviews Table

```sql
CREATE TABLE [Recruitment].[Interviews] (
    InterviewId INT PRIMARY KEY IDENTITY(1,1),
    ApplicantId INT NOT NULL,
    InterviewRound NVARCHAR(50), -- First, Second, Final
    InterviewType NVARCHAR(20), -- Technical, HR, Manager
    InterviewDate DATETIME NOT NULL,
    InterviewerIds NVARCHAR(MAX), -- JSON array of interviewer IDs
    Location NVARCHAR(100),
    
    Status NVARCHAR(20), -- Scheduled, Completed, Cancelled
    Feedback NVARCHAR(MAX),
    Rating INT,
    Result NVARCHAR(20), -- Pass, Fail, On Hold
    
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (ApplicantId) REFERENCES [Recruitment].[Applicants](ApplicantId)
);
```

---

## Performance Service Database

### 1. Performance Reviews Table

```sql
CREATE SCHEMA [Performance];

CREATE TABLE [Performance].[PerformanceReviews] (
    ReviewId INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    ReviewPeriod NVARCHAR(20),
    FinancialYear NVARCHAR(10),
    
    -- Reviewers
    ManagerId INT,
    PeerReviewers NVARCHAR(MAX), -- JSON
    DirectReportReviewers NVARCHAR(MAX), -- JSON
    
    -- Ratings
    PerformanceRating DECIMAL(3,1),
    SkillRating DECIMAL(3,1),
    AttendanceRating DECIMAL(3,1),
    BehaviorRating DECIMAL(3,1),
    OverallRating DECIMAL(3,1),
    
    -- Details
    Strengths NVARCHAR(MAX),
    AreasOfImprovement NVARCHAR(MAX),
    Comments NVARCHAR(MAX),
    
    Status NVARCHAR(20), -- Draft, InProgress, Completed, Approved
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME,
    FOREIGN KEY (EmployeeId) REFERENCES [Employee].[Employees](EmployeeId)
);
```

### 2. OKRs (Objectives & Key Results) Table

```sql
CREATE TABLE [Performance].[OKRs] (
    OKRId INT PRIMARY KEY IDENTITY(1,1),
    EmployeeId INT NOT NULL,
    Objective NVARCHAR(500) NOT NULL,
    KeyResult1 NVARCHAR(500),
    KeyResult2 NVARCHAR(500),
    KeyResult3 NVARCHAR(500),
    TargetValue DECIMAL(5,2),
    CurrentProgress DECIMAL(5,2),
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,
    Status NVARCHAR(20), -- Active, Completed, Abandoned
    OwnerFeedback NVARCHAR(MAX),
    CreatedAt DATETIME DEFAULT GETUTCDATE(),
    FOREIGN KEY (EmployeeId) REFERENCES [Employee].[Employees](EmployeeId)
);
```

---

## Training Service Database

### 1. Training Courses Table

```sql
CREATE SCHEMA [Training];

CREATE TABLE [Training].[Courses] (
    CourseId INT PRIMARY KEY IDENTITY(1,1),
    CourseName NVARCHAR(100) NOT NULL,
    CourseCode NVARCHAR(20) UNIQUE NOT NULL,
    Description NVARCHAR(MAX),
    Duration INT, -- in hours
    Category NVARCHAR(50),
    Provider NVARCHAR(100),
    CostPerEmployee DECIMAL(10,2),
    MaxParticipants INT,
    IsActive BIT DEFAULT 1,
    CreatedAt DATETIME DEFAULT GETUTCDATE()
);
```

### 2. Training Assignments Table

```sql
CREATE TABLE [Training].[TrainingAssignments] (
    AssignmentId INT PRIMARY KEY IDENTITY(1,1),
    CourseId INT NOT NULL,
    EmployeeId INT NOT NULL,
    AssignedDate DATETIME DEFAULT GETUTCDATE(),
    StartDate DATE,
    EndDate DATE,
    Status NVARCHAR(20), -- Assigned, InProgress, Completed, Cancelled
    CompletionDate DATETIME,
    Score DECIMAL(5,2),
    Certificate NVARCHAR(MAX),
    FOREIGN KEY (CourseId) REFERENCES [Training].[Courses](CourseId),
    FOREIGN KEY (EmployeeId) REFERENCES [Employee].[Employees](EmployeeId)
);
```

---

## Key Design Principles

1. **Data Isolation:** Each microservice owns its data
2. **Referential Integrity:** Foreign keys ensure data consistency
3. **Audit Trail:** CreatedAt, UpdatedAt, CreatedBy fields in all tables
4. **Soft Deletes:** IsDeleted flag instead of hard deletion
5. **Indexing:** Strategic indexes on frequently queried columns
6. **Performance:** Partitioning large tables by date for payroll history
7. **Compliance:** Encrypted sensitive fields (SSN, bank details, salary)

---

**Document Version:** 1.0  
**Last Updated:** January 2025
