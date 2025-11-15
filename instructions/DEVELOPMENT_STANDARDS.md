# HR System - Development Standards & Guidelines

## Table of Contents
1. [Code Structure](#code-structure)
2. [Naming Conventions](#naming-conventions)
3. [API Design Standards](#api-design-standards)
4. [Database Standards](#database-standards)
5. [Security Standards](#security-standards)
6. [Testing Standards](#testing-standards)
7. [Documentation Standards](#documentation-standards)

---

## Code Structure

### Backend Project Structure (.NET 8)

Each microservice follows this structure:

```
[ServiceName].Service/
├── Controllers/                   # API endpoint controllers
│   └── [ResourceName]Controller.cs
├── Services/                      # Business logic
│   ├── I[ServiceName].cs         # Interface
│   └── [ServiceName].cs          # Implementation
├── Repositories/                  # Data access layer
│   ├── I[Entity]Repository.cs
│   └── [Entity]Repository.cs
├── Models/
│   ├── Entities/                 # Database entities
│   ├── DTOs/                     # Data transfer objects
│   │   ├── Create[Entity]Dto.cs
│   │   ├── Update[Entity]Dto.cs
│   │   └── [Entity]Dto.cs
│   └── Responses/                # API response models
├── Validators/                    # FluentValidation
│   └── [Entity]Validator.cs
├── Data/
│   ├── [ServiceName]DbContext.cs # Database context
│   ├── Migrations/               # EF Core migrations
│   └── Seeding/                  # Initial data
├── Exceptions/                    # Custom exceptions
│   └── [DomainException].cs
├── Middleware/                    # Service-specific middleware
├── Configuration/                 # Service configuration
│   └── ServiceConfiguration.cs
├── Constants/
│   └── [Domain]Constants.cs
├── Program.cs                    # Service startup
├── appsettings.json             # Configuration
└── appsettings.Development.json

HRSystem.ApiGateway/
├── Middleware/                   # Gateway middleware
├── Configuration/               # Route configuration
├── Policies/                    # Authorization policies
├── Program.cs
└── appsettings.json

HRSystem.Shared/
├── DTOs/                        # Shared DTOs
├── Entities/                    # Base entities
├── Exceptions/                  # Common exceptions
├── Constants/                   # Shared constants
├── Utilities/                   # Helper utilities
├── Extensions/                  # Extension methods
└── Interfaces/                  # Common interfaces

HRSystem.Infrastructure/
├── Authentication/              # Auth implementation
├── Authorization/               # RBAC implementation
├── Messaging/                   # Message queue clients
├── Caching/                     # Redis client wrapper
├── Logging/                     # Structured logging
├── Email/                       # Email service
└── ExternalIntegrations/        # Third-party APIs
```

### Frontend Project Structure (Node Express)

```
src/
├── pages/                       # Page components
│   ├── Dashboard.jsx
│   ├── EmployeeManagement/
│   │   ├── List.jsx
│   │   ├── Create.jsx
│   │   ├── Edit.jsx
│   │   └── View.jsx
│   ├── LeaveManagement/
│   ├── PayrollManagement/
│   ├── RecruitmentManagement/
│   ├── PerformanceManagement/
│   ├── Login.jsx
│   ├── NotFound.jsx
│   └── Unauthorized.jsx
├── components/                  # Reusable components
│   ├── Common/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx
│   ├── Forms/
│   │   ├── EmployeeForm.jsx
│   │   ├── LeaveForm.jsx
│   │   └── BaseForm.jsx
│   ├── Tables/
│   │   ├── EmployeeTable.jsx
│   │   ├── DataTable.jsx
│   │   └── Pagination.jsx
│   ├── Modals/
│   │   ├── ConfirmDialog.jsx
│   │   └── Modal.jsx
│   └── Charts/
│       ├── LineChart.jsx
│       ├── BarChart.jsx
│       └── PieChart.jsx
├── services/                    # API client services
│   ├── apiClient.js
│   ├── employeeService.js
│   ├── leaveService.js
│   ├── payrollService.js
│   ├── recruitmentService.js
│   └── authService.js
├── hooks/                       # Custom React hooks
│   ├── useAuth.js
│   ├── useFetch.js
│   └── useForm.js
├── store/                       # Redux/Pinia state
│   ├── slices/
│   ├── actions/
│   └── reducers/
├── styles/                      # CSS/SCSS
│   ├── common.css
│   ├── variables.css
│   ├── responsive.css
│   └── pages/
├── utils/                       # Utility functions
│   ├── validators.js
│   ├── formatters.js
│   ├── storage.js
│   └── helpers.js
├── middleware/                  # Express middleware
│   ├── authMiddleware.js
│   ├── errorHandler.js
│   └── requestLogger.js
├── views/                       # EJS/Handlebars templates
│   ├── layouts/
│   └── partials/
├── public/                      # Static assets
│   ├── images/
│   ├── icons/
│   ├── fonts/
│   └── css/
├── constants/                   # App constants
│   ├── appConstants.js
│   ├── apiEndpoints.js
│   └── roles.js
├── app.js                       # Express app
├── routes.js                    # Route definitions
├── config.js                    # Configuration
├── package.json
├── .env.example
├── .gitignore
└── docker-compose.yml
```

---

## Naming Conventions

### C# (.NET 8)

| Element | Convention | Example |
|---------|-----------|---------|
| Classes | PascalCase | `EmployeeService`, `PayrollProcessor` |
| Methods | PascalCase | `GetEmployeeById()`, `ProcessPayroll()` |
| Properties | PascalCase | `FirstName`, `DateOfJoining` |
| Variables | camelCase | `employeeCount`, `departmentName` |
| Private fields | _camelCase | `_employeeRepository`, `_logger` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT`, `DEFAULT_TIMEOUT` |
| Interfaces | IPascalCase | `IEmployeeService`, `IRepository` |
| Enums | PascalCase | `EmploymentStatus`, `LeaveType` |
| Boolean | isXxx/hasXxx | `isActive`, `hasPermission` |
| Async methods | AsyncPascalCase | `GetEmployeeByIdAsync()` |
| Namespaces | PascalCase | `HRSystem.Services.Employee`, `HRSystem.Data` |

### JavaScript/TypeScript

| Element | Convention | Example |
|---------|-----------|---------|
| Files | kebab-case | `employee-service.js`, `leave-form.jsx` |
| Directories | kebab-case | `api-clients/`, `ui-components/` |
| Classes | PascalCase | `EmployeeForm`, `LeaveService` |
| Functions | camelCase | `getEmployeeData()`, `formatDate()` |
| Variables | camelCase | `employeeCount`, `departmentName` |
| Constants | UPPER_SNAKE_CASE | `API_TIMEOUT`, `MAX_RETRIES` |
| React Components | PascalCase | `<EmployeeList />`, `<LeaveForm />` |
| Custom hooks | useXxx | `useAuth()`, `useFetch()` |
| Events | onXxx | `onClick`, `onSubmit` |
| Boolean | isXxx/hasXxx | `isLoading`, `hasError` |
| Private fields | _fieldName | `_internalState` |

### Database

| Element | Convention | Example |
|---------|-----------|---------|
| Tables | PascalCase (singular) | `Employee`, `Department`, `LeaveRequest` |
| Columns | PascalCase | `EmployeeId`, `FirstName`, `DateOfJoining` |
| Primary Keys | [TableName]Id | `EmployeeId`, `DepartmentId` |
| Foreign Keys | [ReferencedTable]Id | `DepartmentId`, `ManagerId` |
| Indexes | IX_[TableName]_[Columns] | `IX_Employee_Email`, `IX_LeaveRequest_Status` |
| Constraints | CK_[TableName]_[Column] | `CK_Employee_DateOfBirth` |
| Stored Procedures | sp[ActionName] | `spGetEmployeeDetails`, `spProcessPayroll` |

---

## API Design Standards

### Endpoint Naming

```
Base URL: https://api.hrims.com/v1

Resource Collection:
GET    /employees
POST   /employees
GET    /employees/{id}
PUT    /employees/{id}
PATCH  /employees/{id}
DELETE /employees/{id}

Sub-resources:
GET    /employees/{id}/leaves
POST   /employees/{id}/leaves
GET    /employees/{id}/performance-reviews
PUT    /employees/{id}/performance-reviews/{reviewId}

Filtered Queries:
GET    /employees?department=Sales&status=Active
GET    /leave-requests?status=Pending&approver=101
GET    /payroll?month=2025-01&status=Processed

Actions (Non-CRUD):
POST   /employees/{id}/promote
POST   /employees/{id}/terminate
POST   /leave-requests/{id}/approve
POST   /payroll/process-cycle
```

### Request/Response Format

#### Success Response (200 OK)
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

#### Paginated Response (200 OK)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Retrieved successfully",
  "data": [
    { "employeeId": 1, "firstName": "John" },
    { "employeeId": 2, "firstName": "Jane" }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "totalRecords": 150,
    "totalPages": 8,
    "hasNextPage": true,
    "hasPreviousPage": false
  },
  "timestamp": "2025-01-15T10:30:00Z"
}
```

#### Validation Error Response (400 Bad Request)
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    },
    {
      "field": "dateOfBirth",
      "message": "Employee must be at least 18 years old"
    }
  ],
  "timestamp": "2025-01-15T10:30:00Z"
}
```

#### Not Found Response (404 Not Found)
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Employee not found",
  "errors": [
    {
      "code": "RESOURCE_NOT_FOUND",
      "message": "Employee with ID 999 does not exist"
    }
  ],
  "timestamp": "2025-01-15T10:30:00Z"
}
```

#### Unauthorized Response (401 Unauthorized)
```json
{
  "success": false,
  "statusCode": 401,
  "message": "Authentication required",
  "errors": [
    {
      "code": "AUTH_REQUIRED",
      "message": "Missing or invalid authentication token"
    }
  ],
  "timestamp": "2025-01-15T10:30:00Z"
}
```

#### Forbidden Response (403 Forbidden)
```json
{
  "success": false,
  "statusCode": 403,
  "message": "Access denied",
  "errors": [
    {
      "code": "INSUFFICIENT_PERMISSIONS",
      "message": "You do not have permission to delete employees"
    }
  ],
  "timestamp": "2025-01-15T10:30:00Z"
}
```

#### Server Error Response (500 Internal Server Error)
```json
{
  "success": false,
  "statusCode": 500,
  "message": "Internal server error",
  "errors": [
    {
      "code": "INTERNAL_ERROR",
      "message": "An unexpected error occurred. Please contact support."
    }
  ],
  "timestamp": "2025-01-15T10:30:00Z",
  "traceId": "0HN1GKPDRTBPD:00000001"
}
```

### HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful retrieval/update |
| 201 | Created | Resource created successfully |
| 204 | No Content | Successful deletion |
| 400 | Bad Request | Invalid input/validation failed |
| 401 | Unauthorized | Authentication required |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Resource already exists/conflict |
| 422 | Unprocessable Entity | Semantic error |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server error |
| 503 | Service Unavailable | Service temporarily unavailable |

---

## Database Standards

### Entity Framework Core Models

```csharp
public class Employee : BaseEntity
{
    public int EmployeeId { get; set; }
    public string EmployeeCode { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public string Email { get; set; }
    public string PhoneNumber { get; set; }
    public DateTime DateOfBirth { get; set; }
    public string Gender { get; set; }
    public string NationalId { get; set; }
    
    // Foreign keys
    public int DepartmentId { get; set; }
    public int DesignationId { get; set; }
    public int? ManagerId { get; set; }
    
    // Navigation properties
    [ForeignKey(nameof(DepartmentId))]
    public virtual Department Department { get; set; }
    
    [ForeignKey(nameof(DesignationId))]
    public virtual Designation Designation { get; set; }
    
    [ForeignKey(nameof(ManagerId))]
    public virtual Employee Manager { get; set; }
    
    public virtual ICollection<LeaveRequest> LeaveRequests { get; set; }
}

public class BaseEntity
{
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public int? CreatedBy { get; set; }
    public DateTime? UpdatedAt { get; set; }
    public int? UpdatedBy { get; set; }
    public bool IsDeleted { get; set; } = false;
}
```

### Migrations

```bash
# Create migration
dotnet ef migrations add AddEmployeeTable --project HRSystem.Services.Employee

# Update database
dotnet ef database update --project HRSystem.Services.Employee

# Remove last migration
dotnet ef migrations remove --project HRSystem.Services.Employee
```

---

## Security Standards

### Input Validation

```csharp
public class CreateEmployeeDtoValidator : AbstractValidator<CreateEmployeeDto>
{
    public CreateEmployeeDtoValidator()
    {
        RuleFor(x => x.FirstName)
            .NotEmpty().WithMessage("First name is required")
            .MaximumLength(100).WithMessage("First name cannot exceed 100 characters");
        
        RuleFor(x => x.Email)
            .NotEmpty().WithMessage("Email is required")
            .EmailAddress().WithMessage("Invalid email format");
        
        RuleFor(x => x.DateOfBirth)
            .LessThan(DateTime.Today.AddYears(-18))
            .WithMessage("Employee must be at least 18 years old");
    }
}
```

### Password Hashing

```csharp
// Using ASP.NET Core Identity
var passwordHasher = new PasswordHasher<User>();
var hashedPassword = passwordHasher.HashPassword(user, "PlainTextPassword");
var verificationResult = passwordHasher.VerifyHashedPassword(user, hashedPassword, "PlainTextPassword");
```

### CORS Configuration

```csharp
services.AddCors(options =>
{
    options.AddPolicy("DefaultPolicy", policy =>
    {
        policy
            .WithOrigins("https://app.hrims.com", "https://admin.hrims.com")
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials();
    });
});
```

---

## Testing Standards

### Unit Test Example

```csharp
public class EmployeeServiceTests
{
    private readonly Mock<IEmployeeRepository> _mockRepository;
    private readonly EmployeeService _service;
    
    public EmployeeServiceTests()
    {
        _mockRepository = new Mock<IEmployeeRepository>();
        _service = new EmployeeService(_mockRepository.Object);
    }
    
    [Fact]
    public async Task GetEmployeeById_WithValidId_ReturnsEmployee()
    {
        // Arrange
        var employeeId = 1;
        var employee = new Employee { EmployeeId = employeeId, FirstName = "John" };
        _mockRepository.Setup(r => r.GetByIdAsync(employeeId))
            .ReturnsAsync(employee);
        
        // Act
        var result = await _service.GetEmployeeByIdAsync(employeeId);
        
        // Assert
        Assert.NotNull(result);
        Assert.Equal(employeeId, result.EmployeeId);
        _mockRepository.Verify(r => r.GetByIdAsync(employeeId), Times.Once);
    }
}
```

### Frontend Test Example

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import { EmployeeForm } from './EmployeeForm';

describe('EmployeeForm', () => {
  test('renders form with required fields', () => {
    render(<EmployeeForm />);
    expect(screen.getByLabelText('First Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });
  
  test('submits form with valid data', async () => {
    const onSubmit = jest.fn();
    render(<EmployeeForm onSubmit={onSubmit} />);
    
    fireEvent.change(screen.getByLabelText('First Name'), { target: { value: 'John' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'john@example.com' } });
    fireEvent.click(screen.getByText('Submit'));
    
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
      firstName: 'John',
      email: 'john@example.com'
    }));
  });
});
```

---

## Documentation Standards

### Code Comments

```csharp
/// <summary>
/// Retrieves an employee by their unique identifier.
/// </summary>
/// <param name="employeeId">The unique identifier of the employee</param>
/// <returns>Employee object if found; otherwise null</returns>
/// <exception cref="ArgumentException">Thrown when employeeId is invalid</exception>
public async Task<Employee> GetEmployeeByIdAsync(int employeeId)
{
    if (employeeId <= 0)
        throw new ArgumentException("Employee ID must be positive", nameof(employeeId));
    
    return await _repository.GetByIdAsync(employeeId);
}
```

### JSDoc Comments

```javascript
/**
 * Calculates leave balance for an employee
 * @param {number} employeeId - The unique identifier of the employee
 * @param {Date} fromDate - Start date for calculation
 * @param {Date} toDate - End date for calculation
 * @returns {Promise<Object>} Leave balance object with available and used
 * @throws {Error} If employee not found
 */
async function calculateLeaveBalance(employeeId, fromDate, toDate) {
    // Implementation
}
```

---

**Document Version:** 1.0  
**Last Updated:** January 2025
