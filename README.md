# CataTest

Cypress E2E test suite.

## Connect to GitHub and push

1. Open **PowerShell** (or Terminal) and go to the project folder:
   ```powershell
   cd d:\Cypress
   ```
2. Run the push script:
   ```powershell
   .\push-to-github.ps1
   ```
   If you get an execution policy error, run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\push-to-github.ps1
   ```
3. When prompted, sign in to GitHub (use a [Personal Access Token](https://github.com/settings/tokens) as password).
4. Your repo will be at: https://github.com/catalinpop04/CataTest
