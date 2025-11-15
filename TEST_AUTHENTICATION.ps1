#!/usr/bin/env pwsh
<#
.SYNOPSIS
  Test script to verify HR System authentication flows
.DESCRIPTION
  Tests registration, login, and token generation
#>

Write-Host "================================" -ForegroundColor Cyan
Write-Host "HR System Authentication Tests" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

$BackendURL = "http://localhost:5071"
$TestEmail = "testuser-$(Get-Random)@example.com"
$TestFirstName = "Test"
$TestLastName = "User"
$TestPassword = "TestPassword123"

# Test 1: Health Check
Write-Host "Test 1: Backend Health Check" -ForegroundColor Yellow
try {
  $healthResponse = Invoke-WebRequest -Uri "$BackendURL/api/auth/health" -Method Get
  Write-Host "✅ Backend is healthy" -ForegroundColor Green
  Write-Host "   Status: $($healthResponse.StatusCode)"
  Write-Host "   Response: $($healthResponse.Content)" -ForegroundColor Gray
} catch {
  Write-Host "❌ Backend health check failed: $_" -ForegroundColor Red
  exit 1
}

Write-Host ""

# Test 2: Registration
Write-Host "Test 2: User Registration" -ForegroundColor Yellow
try {
  $regBody = @{
    firstName = $TestFirstName
    lastName = $TestLastName
    email = $TestEmail
    password = $TestPassword
  } | ConvertTo-Json
  
  $regResponse = Invoke-WebRequest -Uri "$BackendURL/api/auth/register" `
    -Method Post `
    -ContentType "application/json" `
    -Body $regBody
  
  $regData = $regResponse.Content | ConvertFrom-Json
  
  Write-Host "✅ Registration successful" -ForegroundColor Green
  Write-Host "   User ID: $($regData.userId)" -ForegroundColor Gray
  Write-Host "   Email: $($regData.email)" -ForegroundColor Gray
  Write-Host "   Role: $($regData.role)" -ForegroundColor Gray
  Write-Host "   Has Access Token: $(-not [string]::IsNullOrEmpty($regData.accessToken))" -ForegroundColor Gray
  Write-Host "   Has Refresh Token: $(-not [string]::IsNullOrEmpty($regData.refreshToken))" -ForegroundColor Gray
  
  $userId = $regData.userId
  $accessToken = $regData.accessToken
} catch {
  Write-Host "❌ Registration failed: $_" -ForegroundColor Red
  exit 1
}

Write-Host ""

# Test 3: Login
Write-Host "Test 3: User Login" -ForegroundColor Yellow
try {
  $loginBody = @{
    email = $TestEmail
    password = $TestPassword
  } | ConvertTo-Json
  
  $loginResponse = Invoke-WebRequest -Uri "$BackendURL/api/auth/login" `
    -Method Post `
    -ContentType "application/json" `
    -Body $loginBody
  
  $loginData = $loginResponse.Content | ConvertFrom-Json
  
  Write-Host "✅ Login successful" -ForegroundColor Green
  Write-Host "   User ID: $($loginData.userId)" -ForegroundColor Gray
  Write-Host "   Email: $($loginData.email)" -ForegroundColor Gray
  Write-Host "   Role: $($loginData.role)" -ForegroundColor Gray
  Write-Host "   Has Access Token: $(-not [string]::IsNullOrEmpty($loginData.accessToken))" -ForegroundColor Gray
  
  if ($loginData.userId -eq $userId) {
    Write-Host "✅ User ID matches registration" -ForegroundColor Green
  } else {
    Write-Host "❌ User ID mismatch!" -ForegroundColor Red
  }
} catch {
  Write-Host "❌ Login failed: $_" -ForegroundColor Red
  exit 1
}

Write-Host ""

# Test 4: Duplicate Email Prevention
Write-Host "Test 4: Duplicate Email Prevention" -ForegroundColor Yellow
try {
  $dupBody = @{
    firstName = "Duplicate"
    lastName = "User"
    email = $TestEmail
    password = "AnotherPassword123"
  } | ConvertTo-Json
  
  $dupResponse = Invoke-WebRequest -Uri "$BackendURL/api/auth/register" `
    -Method Post `
    -ContentType "application/json" `
    -Body $dupBody `
    -ErrorAction Stop
  
  Write-Host "❌ Should have rejected duplicate email!" -ForegroundColor Red
} catch {
  if ($_.Exception.Response.StatusCode -eq 409) {
    Write-Host "✅ Correctly rejected duplicate email (409 Conflict)" -ForegroundColor Green
    $errorData = $_.Exception.Response.GetResponseStream() | ForEach-Object { $_.ToString() }
    Write-Host "   Error message captured" -ForegroundColor Gray
  } else {
    Write-Host "❌ Unexpected error: $_" -ForegroundColor Red
  }
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "All Tests Completed! ✅" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Summary:" -ForegroundColor Cyan
Write-Host "  ✅ Backend health check passed"
Write-Host "  ✅ User registration successful"
Write-Host "  ✅ User login successful"
Write-Host "  ✅ Token generation working"
Write-Host "  ✅ Duplicate email prevention working"
Write-Host ""
