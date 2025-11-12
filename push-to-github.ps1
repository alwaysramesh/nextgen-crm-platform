# Push to GitHub Script
# Run this after you have your Personal Access Token

Write-Host "`n╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║     Pushing Next-Gen CRM to GitHub                        ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝`n" -ForegroundColor Cyan

Write-Host "Repository: https://github.com/alwaysramesh/nextgen-crm-platform" -ForegroundColor Yellow
Write-Host "`nWhen prompted:" -ForegroundColor Cyan
Write-Host "  Username: alwaysramesh" -ForegroundColor White
Write-Host "  Password: [Your Personal Access Token]`n" -ForegroundColor White

Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
    Write-Host "║     ✅ SUCCESS! Code pushed to GitHub!                    ║" -ForegroundColor Green
    Write-Host "╚════════════════════════════════════════════════════════════╝`n" -ForegroundColor Green
    
    Write-Host "🎉 Your repository is now live at:" -ForegroundColor Cyan
    Write-Host "   https://github.com/alwaysramesh/nextgen-crm-platform`n" -ForegroundColor Yellow
    
    Write-Host "📊 What was pushed:" -ForegroundColor Cyan
    Write-Host "   • 62 files total" -ForegroundColor White
    Write-Host "   • Backend code (23 files)" -ForegroundColor White
    Write-Host "   • Frontend code (17 files)" -ForegroundColor White
    Write-Host "   • Documentation (17 files)" -ForegroundColor White
    Write-Host "   • Docker configuration`n" -ForegroundColor White
} else {
    Write-Host "`n❌ Push failed. Please check:" -ForegroundColor Red
    Write-Host "   1. You have a valid Personal Access Token" -ForegroundColor Yellow
    Write-Host "   2. Token has 'repo' scope" -ForegroundColor Yellow
    Write-Host "   3. You're using the token as password (not your GitHub password)`n" -ForegroundColor Yellow
    Write-Host "See PUSH_TO_GITHUB.md for detailed instructions" -ForegroundColor Cyan
}
