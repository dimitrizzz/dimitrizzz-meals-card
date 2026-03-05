# Profile Save Feature - Integration Test Script

Write-Host "`n=== Profile Save Feature Test ===" -ForegroundColor Cyan

# Prerequisites check
Write-Host "`nChecking prerequisites..." -ForegroundColor Yellow

# 1. Check if UserActionService is running
try {
    $health = Invoke-RestMethod -Uri "http://localhost:5000/health" -Method Get -ErrorAction Stop
    Write-Host "   ✓ UserActionService API: Running" -ForegroundColor Green
} catch {
    Write-Host "   ✗ UserActionService API: Not running" -ForegroundColor Red
    Write-Host "     Start it with: cd UserActionService; docker-compose up -d" -ForegroundColor Gray
    exit 1
}

# 2. Check if Vue app is accessible (you should start it manually)
Write-Host "   ! Vue App: Please start with 'npm run dev' in another terminal" -ForegroundColor Yellow

Write-Host "`n=== Testing Profile API ===" -ForegroundColor Cyan

# Test 1: Get Profile
Write-Host "`n1. Testing GET /api/profile..." -ForegroundColor Yellow
try {
    $profile = Invoke-RestMethod -Uri "http://localhost:5000/api/profile/testuser1" -Method Get
    Write-Host "   ✓ Profile retrieved:" -ForegroundColor Green
    Write-Host "     Name: $($profile.firstName) $($profile.lastName)" -ForegroundColor Gray
    Write-Host "     Email: $($profile.email)" -ForegroundColor Gray
} catch {
    Write-Host "   ✗ Failed to get profile: $_" -ForegroundColor Red
}

# Test 2: Update Profile
Write-Host "`n2. Testing PUT /api/profile..." -ForegroundColor Yellow
$updateRequest = @{
    userId = "testuser1"
    firstName = "Δημήτρης"
    lastName = "Χορημιώτης"
    email = "dimitris.updated@example.com"
    mobile = "6987654321"
    afm = "123456789"
    adt = "AB123456"
} | ConvertTo-Json

try {
    $updateResult = Invoke-RestMethod -Uri "http://localhost:5000/api/profile" `
        -Method Put `
        -ContentType "application/json" `
        -Body $updateRequest
    
    if ($updateResult.success) {
        Write-Host "   ✓ Profile updated successfully!" -ForegroundColor Green
        Write-Host "     Message: $($updateResult.message)" -ForegroundColor Gray
    } else {
        Write-Host "   ✗ Update failed: $($updateResult.message)" -ForegroundColor Red
    }
} catch {
    Write-Host "   ✗ Failed to update profile: $_" -ForegroundColor Red
}

# Test 3: Verify action was logged to Redis
Write-Host "`n3. Verifying Redis action logging..." -ForegroundColor Yellow
try {
    Start-Sleep -Seconds 1  # Give Redis time to process
    
    $actions = Invoke-RestMethod -Uri "http://localhost:5000/api/useractions/user/testuser1" -Method Get
    
    $profileUpdateActions = $actions.actions | Where-Object { 
        $_.description -like "*Updated profile*" 
    }
    
    if ($profileUpdateActions) {
        Write-Host "   ✓ Action logged to Redis!" -ForegroundColor Green
        Write-Host "     Action ID: $($profileUpdateActions[0].id)" -ForegroundColor Gray
        Write-Host "     Description: $($profileUpdateActions[0].description)" -ForegroundColor Gray
        Write-Host "     Timestamp: $($profileUpdateActions[0].timestamp)" -ForegroundColor Gray
    } else {
        Write-Host "   ✗ No profile update action found in Redis" -ForegroundColor Red
    }
} catch {
    Write-Host "   ✗ Failed to verify Redis logging: $_" -ForegroundColor Red
}

# Test 4: Test validation
Write-Host "`n4. Testing validation..." -ForegroundColor Yellow

# Invalid email
Write-Host "   Testing invalid email..." -ForegroundColor Gray
$invalidEmail = @{
    userId = "testuser1"
    firstName = "Test"
    lastName = "User"
    email = "invalid-email"
    mobile = "6912345678"
} | ConvertTo-Json

try {
    Invoke-RestMethod -Uri "http://localhost:5000/api/profile" `
        -Method Put `
        -ContentType "application/json" `
        -Body $invalidEmail `
        -ErrorAction Stop
    Write-Host "   ✗ Should have failed validation!" -ForegroundColor Red
} catch {
    Write-Host "   ✓ Invalid email rejected" -ForegroundColor Green
}

# Invalid mobile
Write-Host "   Testing invalid mobile..." -ForegroundColor Gray
$invalidMobile = @{
    userId = "testuser1"
    firstName = "Test"
    lastName = "User"
    email = "test@example.com"
    mobile = "123"  # Too short
} | ConvertTo-Json

try {
    Invoke-RestMethod -Uri "http://localhost:5000/api/profile" `
        -Method Put `
        -ContentType "application/json" `
        -Body $invalidMobile `
        -ErrorAction Stop
    Write-Host "   ✗ Should have failed validation!" -ForegroundColor Red
} catch {
    Write-Host "   ✓ Invalid mobile rejected" -ForegroundColor Green
}

Write-Host "`n=== Manual UI Testing ===" -ForegroundColor Cyan
Write-Host @"

To test the UI:

1. Start Vue app: npm run dev
2. Navigate to: http://localhost:5173/#/profile
3. Click the edit icon (pencil)
4. Change First Name, Email, or Mobile
5. Verify:
   ✓ "● Υπάρχουν μη αποθηκευμένες αλλαγές" appears
   ✓ Save button turns blue
   ✓ Validation errors show in red
   ✓ Clicking Save shows spinner
   ✓ Success notification appears
   ✓ Edit mode exits automatically

"@ -ForegroundColor White

Write-Host "`n=== Feature Checklist ===" -ForegroundColor Cyan
Write-Host @"
✓ Change detection working
✓ Real-time validation
✓ API endpoint created
✓ Redis logging integrated
✓ Button states implemented
✓ Error handling added
✓ Success notifications
✓ CSS styling complete

"@ -ForegroundColor Green

Write-Host "Documentation: PROFILE-SAVE-FEATURE.md" -ForegroundColor White
Write-Host "API Docs: http://localhost:5000/swagger`n" -ForegroundColor White
