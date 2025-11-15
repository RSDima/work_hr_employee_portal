# HR System - Security & Compliance Guide

## Table of Contents

1. [Authentication & Authorization](#authentication--authorization)
2. [Data Protection](#data-protection)
3. [Compliance Requirements](#compliance-requirements)
4. [Security Practices](#security-practices)
5. [Incident Response](#incident-response)

---

## Authentication & Authorization

### OAuth 2.0 Implementation

#### Authorization Code Flow with PKCE

```
User → App → Auth Service → User logs in → Auth Service returns code
App exchanges code for token → App uses token for API calls
```

**Implementation Details:**

```csharp
// Startup configuration
services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.Authority = "https://auth.hrims.com";
    options.Audience = "hrims-api";
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ClockSkew = TimeSpan.Zero
    };
});

// JWT Token Structure
{
  "sub": "user123",
  "email": "john@company.com",
  "name": "John Doe",
  "roles": ["Employee", "Manager"],
  "permissions": ["employee.read", "leave.approve"],
  "iat": 1705315200,
  "exp": 1705318800,
  "iss": "hrims-auth",
  "aud": "hrims-api"
}
```

### SSO Integration

#### Azure Active Directory

```csharp
services.AddMicrosoftIdentityWebAppAuthentication(Configuration);

// appsettings.json
{
  "AzureAd": {
    "Instance": "https://login.microsoftonline.com/",
    "TenantId": "your-tenant-id",
    "ClientId": "your-client-id",
    "ClientSecret": "your-client-secret",
    "CallbackPath": "/signin-oidc"
  }
}
```

#### SAML 2.0

```csharp
services.AddAuthentication(options =>
{
    options.DefaultScheme = "Cookies";
    options.DefaultChallengeScheme = "SAML2";
})
.AddCookie()
.AddSAML2(options =>
{
    options.SPOptions.EntityId = new EntityId("https://hrims.com/saml");
    options.IdentityProviders.Add(
        new IdentityProviderOptions
        {
            EntityId = new EntityId("https://idp.company.com"),
            // ... configuration
        }
    );
});
```

### Multi-Factor Authentication (MFA)

#### TOTP (Time-based One-Time Password)

```csharp
public class MFAService : IMFAService
{
    public async Task<string> GenerateTOTPSecretAsync(int userId)
    {
        var user = await _userManager.FindByIdAsync(userId.ToString());
        var secret = Guid.NewGuid().ToString().Replace("-", "").Substring(0, 32);
        
        // Store encrypted secret in database
        user.TOTPSecret = _encryptionService.Encrypt(secret);
        await _userManager.UpdateAsync(user);
        
        // Generate QR code for authenticator app
        var qrCodeUrl = $"otpauth://totp/HRIMS:{user.Email}?secret={secret}&issuer=HRIMS";
        return qrCodeUrl;
    }
    
    public async Task<bool> VerifyTOTPAsync(int userId, string token)
    {
        var user = await _userManager.FindByIdAsync(userId.ToString());
        var secret = _encryptionService.Decrypt(user.TOTPSecret);
        
        var totp = new Totp(Base32Encoding.ToBytes(secret));
        var isValid = totp.VerifyTotp(token, out long timeStepMatched, new VerificationWindow(previous: 1, future: 1));
        
        return isValid;
    }
}
```

#### SMS Verification

```csharp
public class SMSMFAService : IMFAService
{
    private readonly ITwilioClient _twilioClient;
    
    public async Task<string> SendSMSTokenAsync(string phoneNumber)
    {
        var token = GenerateRandomToken(6); // 6-digit token
        
        var message = await _twilioClient.SendAsync(new Message
        {
            To = phoneNumber,
            Body = $"Your HRIMS verification code is: {token}"
        });
        
        // Store token with expiry (5 minutes)
        await _cache.SetAsync($"mfa:sms:{phoneNumber}", token, TimeSpan.FromMinutes(5));
        
        return message.Sid;
    }
    
    public async Task<bool> VerifySMSTokenAsync(string phoneNumber, string token)
    {
        var storedToken = await _cache.GetAsync($"mfa:sms:{phoneNumber}");
        return storedToken == token;
    }
}
```

### Role-Based Access Control (RBAC)

#### Policy-Based Authorization

```csharp
// Authorization policies
services.AddAuthorization(options =>
{
    options.AddPolicy("IsHRAdmin", policy =>
        policy.RequireRole("HR Administrator"));
    
    options.AddPolicy("CanApproveLeave", policy =>
        policy.RequireClaim("permissions", "leave.approve"));
    
    options.AddPolicy("IsManager", policy =>
        policy.RequireRole("Manager", "HR Administrator"));
});

// Attribute-based authorization
[Authorize(Policy = "CanApproveLeave")]
[HttpPost("leave-requests/{id}/approve")]
public async Task<IActionResult> ApproveLeaveRequest(int id)
{
    // Implementation
}

// Custom claim-based
[Authorize]
public async Task<IActionResult> GetEmployeeDetails(int employeeId)
{
    var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
    var role = User.FindFirst(ClaimTypes.Role)?.Value;
    
    if (role == "Employee" && userId != employeeId.ToString())
    {
        return Forbid();
    }
    
    // Implementation
}
```

---

## Data Protection

### Encryption at Rest

#### Transparent Data Encryption (TDE)

```sql
-- SQL Server TDE
CREATE MASTER KEY ENCRYPTION BY PASSWORD = 'Strong@Password!';

CREATE CERTIFICATE TDE_Certificate
    WITH SUBJECT = 'TDE Certificate';

CREATE DATABASE ENCRYPTION KEY
    WITH ALGORITHM = AES_256
    ENCRYPTION BY SERVER CERTIFICATE TDE_Certificate;

ALTER DATABASE HRSystem_Employee
    SET ENCRYPTION ON;
```

#### Field-Level Encryption

```csharp
public class SensitiveDataEncryption
{
    private readonly IEncryptionProvider _encryptionProvider;
    
    public async Task<Employee> CreateEmployeeAsync(CreateEmployeeDto dto)
    {
        var employee = new Employee
        {
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            Email = dto.Email,
            // Encrypt sensitive fields
            NationalId = _encryptionProvider.Encrypt(dto.NationalId),
            AccountNumber = _encryptionProvider.Encrypt(dto.AccountNumber),
            Salary = _encryptionProvider.Encrypt(dto.Salary.ToString())
        };
        
        return await _repository.AddAsync(employee);
    }
}

// Custom value converter for EF Core
modelBuilder.Entity<Employee>()
    .Property(e => e.NationalId)
    .HasConversion(
        v => _encryptionProvider.Encrypt(v),
        v => _encryptionProvider.Decrypt(v)
    );
```

### Encryption in Transit

#### TLS Configuration

```csharp
// Force HTTPS
app.UseHttpsRedirection();

// HSTS (HTTP Strict Transport Security)
app.UseHsts();

// appsettings.json
{
  "Kestrel": {
    "Endpoints": {
      "HttpsInlineCertAndKey": {
        "Url": "https://0.0.0.0:443",
        "Certificate": {
          "Path": "/path/to/cert.pfx",
          "Password": "password"
        }
      }
    }
  }
}
```

#### Certificate Pinning

```csharp
public class CertificatePinningHandler : HttpClientHandler
{
    private readonly string[] _pinnedCertificateThumbprints;
    
    public CertificatePinningHandler(params string[] pinnedCertificateThumbprints)
    {
        _pinnedCertificateThumbprints = pinnedCertificateThumbprints;
        ServerCertificateCustomValidationCallback = ValidateCertificate;
    }
    
    private bool ValidateCertificate(HttpRequestMessage request, X509Certificate2 cert, X509Chain chain, SslPolicyErrors errors)
    {
        if (errors == SslPolicyErrors.None)
        {
            return _pinnedCertificateThumbprints.Contains(cert.Thumbprint);
        }
        
        return false;
    }
}

// Usage
var handler = new CertificatePinningHandler("thumbprint1", "thumbprint2");
var httpClient = new HttpClient(handler);
```

### Password Security

#### Password Hashing

```csharp
// Using ASP.NET Identity Password Hasher
var passwordHasher = new PasswordHasher<User>();

// On registration/password change
var hashedPassword = passwordHasher.HashPassword(user, plainTextPassword);
user.PasswordHash = hashedPassword;

// On login
var result = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, providedPassword);
if (result == PasswordVerificationResult.Success)
{
    // Password is correct
}
```

#### Password Policy

```csharp
services.Configure<IdentityOptions>(options =>
{
    options.Password.RequiredLength = 12;
    options.Password.RequireDigit = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireUppercase = true;
    options.Password.RequireNonAlphanumeric = true;
    
    // Lockout settings
    options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(5);
    options.Lockout.MaxFailedAccessAttempts = 3;
});
```

---

## Compliance Requirements

### POPIA (Protection of Personal Information Act)

#### Data Subject Access

```csharp
[HttpGet("export-personal-data/{employeeId}")]
[Authorize]
public async Task<IActionResult> ExportPersonalData(int employeeId)
{
    // Verify authorization
    var currentUserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
    if (currentUserId != employeeId.ToString() && !User.IsInRole("HR Administrator"))
    {
        return Forbid();
    }
    
    var employee = await _employeeService.GetEmployeeWithAllDataAsync(employeeId);
    
    // Convert to portable format (JSON/XML)
    var exportData = new
    {
        employee,
        leaveRecords = await _leaveService.GetAllLeaveRecordsAsync(employeeId),
        payrollRecords = await _payrollService.GetAllPayslipsAsync(employeeId),
        performanceReviews = await _performanceService.GetAllReviewsAsync(employeeId)
    };
    
    var json = JsonSerializer.Serialize(exportData);
    
    return File(Encoding.UTF8.GetBytes(json), "application/json", $"personal-data-{employeeId}.json");
}
```

#### Data Erasure (Right to Be Forgotten)

```csharp
[HttpDelete("personal-data/{employeeId}")]
[Authorize]
public async Task<IActionResult> DeletePersonalData(int employeeId)
{
    // Verify authorization and retention policies
    var employee = await _employeeService.GetEmployeeAsync(employeeId);
    
    if (!CanDeletePersonalData(employee))
    {
        return BadRequest("Data cannot be deleted due to retention policies");
    }
    
    // Pseudonymize instead of delete
    employee.FirstName = $"Deleted-{employeeId}";
    employee.Email = $"deleted-{employeeId}@hrims.local";
    employee.PhoneNumber = null;
    employee.NationalId = null;
    employee.IsDeleted = true;
    
    await _employeeService.UpdateEmployeeAsync(employee);
    
    // Log deletion in audit trail
    await _auditService.LogAsync("DATA_ERASURE", "Employee", employeeId, $"Personal data erased for employee {employeeId}");
    
    return Ok(new { message = "Personal data erased successfully" });
}
```

### GDPR (General Data Protection Regulation)

#### Data Processing Agreement (DPA)

```
Required Components:
1. Subject matter and duration of processing
2. Nature and purpose of processing
3. Types of personal data and categories of data subjects
4. Security and confidentiality obligations
5. Audit and inspection rights
6. Subcontractor management
7. Data subject rights compliance
8. Breach notification procedures
```

#### Right to Portability

```csharp
[HttpGet("data-portability/{employeeId}")]
[Authorize]
public async Task<IActionResult> GetDataPortability(int employeeId)
{
    var employee = await _employeeService.GetEmployeeAsync(employeeId);
    
    var portableData = new
    {
        employee = new { employee.FirstName, employee.LastName, employee.Email },
        leave = await _leaveService.GetLeaveDataAsync(employeeId),
        performance = await _performanceService.GetPerformanceDataAsync(employeeId),
        training = await _trainingService.GetTrainingDataAsync(employeeId)
    };
    
    // Return in standard format (CSV, JSON, XML)
    return Ok(portableData);
}
```

### ISO 27001 (Information Security Management)

#### Access Control Matrix

| Role | Employee:Read | Employee:Create | Employee:Delete | Payroll:Process | Leave:Approve |
|------|---------------|-----------------|-----------------|-----------------|---------------|
| System Admin | ✓ | ✓ | ✓ | ✓ | ✓ |
| HR Admin | ✓ | ✓ | ✓ | ✓ | ✓ |
| Manager | ✓ | ✗ | ✗ | ✗ | ✓ (team only) |
| Employee | ✓ (own) | ✗ | ✗ | ✗ | ✗ |

#### Information Classification

```
Classification Levels:
1. Public - No restrictions
2. Internal - Within organization only
3. Confidential - Limited access (HR, Management)
4. Restricted - Highly sensitive (Payroll, Medical)
```

---

## Security Practices

### Input Validation

```csharp
public class CreateEmployeeDtoValidator : AbstractValidator<CreateEmployeeDto>
{
    public CreateEmployeeDtoValidator()
    {
        RuleFor(x => x.FirstName)
            .NotEmpty()
            .Length(1, 100)
            .Matches(@"^[a-zA-Z\s]*$").WithMessage("Only letters and spaces allowed");
        
        RuleFor(x => x.Email)
            .NotEmpty()
            .EmailAddress()
            .Must(BeValidCorporateEmail).WithMessage("Must use corporate email");
        
        RuleFor(x => x.DateOfBirth)
            .LessThan(DateTime.Today.AddYears(-18))
            .WithMessage("Must be at least 18 years old");
        
        RuleFor(x => x.Salary)
            .GreaterThan(0)
            .LessThanOrEqualTo(1000000);
    }
    
    private bool BeValidCorporateEmail(string email)
    {
        return email.EndsWith("@company.com");
    }
}
```

### SQL Injection Prevention

```csharp
// ✓ Parameterized queries (SAFE)
var employees = await _context.Employees
    .FromSqlInterpolated($"SELECT * FROM Employees WHERE EmployeeId = {employeeId}")
    .ToListAsync();

// ✗ String concatenation (UNSAFE)
var employees = _context.Employees
    .FromSqlRaw($"SELECT * FROM Employees WHERE EmployeeId = {employeeId}");
```

### XSS Prevention

```csharp
// ASP.NET Core automatically encodes output in Razor
// But for API responses:
public class XSSPreventionMiddleware
{
    private readonly RequestDelegate _next;
    
    public async Task InvokeAsync(HttpContext context)
    {
        context.Response.Headers.Add("X-Content-Type-Options", "nosniff");
        context.Response.Headers.Add("X-Frame-Options", "DENY");
        context.Response.Headers.Add("X-XSS-Protection", "1; mode=block");
        context.Response.Headers.Add("Content-Security-Policy", "default-src 'self'");
        
        await _next(context);
    }
}

// Add to Startup
app.UseMiddleware<XSSPreventionMiddleware>();
```

### CORS Configuration

```csharp
services.AddCors(options =>
{
    options.AddPolicy("ProductionPolicy", policy =>
    {
        policy
            .WithOrigins(
                "https://app.hrims.com",
                "https://admin.hrims.com"
            )
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials()
            .WithExposedHeaders("X-Total-Count", "X-Page-Number")
            .SetIsOriginAllowed(origin => 
                new Uri(origin).Host.EndsWith("hrims.com"));
    });
});

app.UseCors("ProductionPolicy");
```

### Rate Limiting

```csharp
services.AddRateLimiter(options =>
{
    options.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(context =>
    {
        var clientId = context.Request.Headers["X-Client-Id"].ToString();
        return RateLimitPartition.GetFixedWindowLimiter(
            clientId,
            _ => new FixedWindowRateLimiterOptions
            {
                AutoReplenishment = true,
                PermitLimit = 100,
                Window = TimeSpan.FromMinutes(1)
            }
        );
    });
});
```

---

## Incident Response

### Security Incident Detection

```csharp
public class SecurityMonitoring
{
    // Detect brute force attempts
    public async Task CheckBruteForceAsync(string username)
    {
        var attempts = await _cache.GetAsync($"login-attempts:{username}");
        
        if (attempts >= 3)
        {
            var user = await _userManager.FindByNameAsync(username);
            user.LockoutEnd = DateTimeOffset.UtcNow.AddMinutes(15);
            await _userManager.UpdateAsync(user);
            
            await _alertingService.SendAlert(AlertSeverity.High, 
                $"Brute force attack detected for user {username}");
        }
    }
    
    // Detect unusual data access
    public async Task CheckUnusualAccessAsync(int userId, string module, int recordCount)
    {
        var baseline = await _analyticsService.GetAccessBaselineAsync(userId, module);
        
        if (recordCount > baseline * 5)
        {
            await _alertingService.SendAlert(AlertSeverity.Medium,
                $"Unusual data access pattern for user {userId} in {module}");
        }
    }
}
```

### Breach Notification

```csharp
public class BreachNotificationService
{
    public async Task NotifyBreachAsync(string description, List<int> affectedEmployeeIds)
    {
        // Log breach
        await _auditService.LogAsync("SECURITY_BREACH", "System", null, description);
        
        // Notify affected individuals
        foreach (var employeeId in affectedEmployeeIds)
        {
            var employee = await _employeeService.GetEmployeeAsync(employeeId);
            
            var notification = new Notification
            {
                EmployeeId = employeeId,
                Title = "Security Incident Notification",
                Message = description,
                Priority = NotificationPriority.High,
                CreatedAt = DateTime.UtcNow
            };
            
            await _notificationService.CreateAsync(notification);
            await _emailService.SendAsync(employee.Email, "Security Notification", description);
        }
        
        // Report to authorities (if required)
        if (RequiresAuthorityNotification(affectedEmployeeIds.Count))
        {
            await _complianceService.NotifyRegulatoryAuthoritiesAsync(description);
        }
    }
}
```

---

## Security Checklist

- [ ] All sensitive data encrypted at rest and in transit
- [ ] Authentication required for all endpoints
- [ ] Authorization policies enforced consistently
- [ ] HTTPS/TLS 1.3 enforced
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention (parameterized queries)
- [ ] XSS protection enabled
- [ ] CSRF tokens implemented
- [ ] Security headers configured
- [ ] Audit logging comprehensive
- [ ] MFA available for all user roles
- [ ] Password policy enforced
- [ ] Regular security audits scheduled
- [ ] Incident response plan documented
- [ ] Data backup and recovery tested
- [ ] Third-party dependencies regularly updated
- [ ] Secrets not stored in code
- [ ] API documentation doesn't expose sensitive info

---

**Document Version:** 1.0  
**Last Updated:** January 2025
