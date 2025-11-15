# 🎯 QUICK START GUIDE - HR System Authentication

## ⚡ Quick Commands to Get Running

### Start Backend Service
```powershell
cd 'c:\workbench\hr_system\backend\HRSystem.Services.Authentication'
dotnet run
```
✅ Backend running on: **http://localhost:5071**

### Start Frontend Server (in NEW terminal)
```powershell
node 'c:\workbench\hr_system\frontend\server.js'
```
✅ Frontend running on: **http://localhost:3000**

### Open Application
```
http://localhost:3000
```

---

## 🎮 Using the Application

### Create New Account
1. Go to http://localhost:3000
2. Click **"Create one"** link
3. Fill in the registration form:
   - First Name: `John`
   - Last Name: `Doe`
   - Email: `john@example.com`
   - Password: `Password123`
   - Confirm: `Password123`
   - ✓ Check terms
4. Click **"Create Account"**
5. Success! → Redirected to login

### Login
1. Enter the email you registered with
2. Enter your password
3. Click **"Sign In"**
4. Success! → See Dashboard with your info

---

## 📡 API Testing Commands

### Test with PowerShell
```powershell
# Health Check
Invoke-WebRequest -Uri "http://localhost:5071/api/auth/health" -Method Get

# Register User
$body = @{
    firstName = "John"
    lastName = "Doe"
    email = "john@example.com"
    password = "Password123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5071/api/auth/register" `
    -Method Post `
    -ContentType "application/json" `
    -Body $body

# Login
$loginBody = @{
    email = "john@example.com"
    password = "Password123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5071/api/auth/login" `
    -Method Post `
    -ContentType "application/json" `
    -Body $loginBody
```

---

## 📂 Important Files

| File | Purpose |
|------|---------|
| `backend/HRSystem.Services.Authentication/Program.cs` | Backend configuration |
| `frontend/server.js` | Frontend Express server |
| `frontend/public/app.js` | Complete authentication app |
| `TEST_AUTHENTICATION.ps1` | Automated test script |

---

## ✅ What's Working

✅ User Registration  
✅ User Login  
✅ Password Validation  
✅ Email Validation  
✅ Token Generation  
✅ Token Storage  
✅ Error Handling  
✅ Duplicate Prevention  

---

## 🔧 Troubleshooting

### Port Already in Use?
```powershell
# Check what's using port 3000 or 5071
netstat -ano | findstr ":3000"
netstat -ano | findstr ":5071"

# Kill the process
Stop-Process -Id <PID> -Force
```

### Dependencies Not Installed?
```powershell
cd frontend
npm install
```

### Can't Connect to Backend?
- Make sure backend is running on http://localhost:5071
- Check server.js has correct API_BASE_URL
- Restart both services

---

## 📊 System Overview

```
Frontend (http://localhost:3000)
    └── Express Server
        └── Serves HTML/CSS/JS
        └── Proxy to Backend
        
Backend (http://localhost:5071)
    └── ASP.NET Core
        └── Registration Endpoint
        └── Login Endpoint
        └── Health Endpoint
        └── In-Memory Database
```

---

## 🎯 Features

### Authentication
- Register with email/password
- Login with email/password
- Token-based sessions
- Automatic token storage

### Validation
- Email format checking
- Password strength (8+ chars)
- Name validation
- Duplicate email prevention

### Security
- Password hashing
- CORS enabled
- Error message filtering
- Token expiration

---

## 📝 Default Test User

You can use these credentials to test:
```
Email: test@example.com
Password: TestPassword123
```

(Note: Register this user first!)

---

## 🆘 Need Help?

### Check Logs
- Frontend logs appear in Node.js terminal
- Backend logs appear in dotnet terminal

### Check Status
```powershell
# Is backend running?
curl http://localhost:5071/api/auth/health

# Is frontend serving?
curl http://localhost:3000
```

### Read Documentation
- `SYSTEM_STATUS.md` - Full system status
- `IMPLEMENTATION_GUIDE.md` - Complete guide
- `TEST_RESULTS_SUMMARY.md` - Test results

---

## 🎉 Ready to Go!

Everything is configured and ready to use. Just start both services and visit http://localhost:3000!

**Happy coding! 🚀**
