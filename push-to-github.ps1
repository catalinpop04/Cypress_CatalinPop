# Push Cypress project to GitHub - run this in PowerShell
# Right-click -> Run with PowerShell, or: powershell -ExecutionPolicy Bypass -File push-to-github.ps1

$ErrorActionPreference = "Stop"
$ProjectPath = if ($PSScriptRoot) { $PSScriptRoot } else { "d:\Cypress" }
$GitExe = "C:\Program Files\Git\bin\git.exe"

Set-Location $ProjectPath

# If git doesn't recognize the repo, do a clean init (removes any partial .git)
$ErrorActionPreference = "SilentlyContinue"
$null = & $GitExe status 2>&1
$needInit = ($LASTEXITCODE -ne 0)
$ErrorActionPreference = "Stop"
if ($needInit) {
    Write-Host "Setting up git repository..."
    if (Test-Path ".git") { Remove-Item -Path ".git" -Recurse -Force }
    & $GitExe init
    & $GitExe branch -M main
    & $GitExe remote add origin https://github.com/catalinpop04/CataTest.git
}

Write-Host "Staging files..."
& $GitExe add .

Write-Host "Committing..."
& $GitExe commit -m "Initial commit: Cypress test suite"

Write-Host "Pushing to GitHub..."
& $GitExe push -u origin main

Write-Host "Done. Your Cypress tests are at https://github.com/catalinpop04/CataTest"
