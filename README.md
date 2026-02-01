# Cypress E2E Test Suite

End-to-end tests for AirportLabs and eMAG flows using Cypress.

## Prerequisites
- Node.js (LTS recommended)
- npm

## Installation
```powershell
npm install
```

## Run tests
```powershell
npx cypress run
```

## Open Cypress UI
```powershell
npx cypress open
```

## Cypress version
This project uses Cypress `15.9.0` (see `package.json`).

## Project structure
- `cypress/e2e/` — test specs (scenarios)
- `cypress/fixtures/` — test data and selectors used by specs
- `cypress/support/` — shared commands and setup
- `cypress/support/pages/` — page objects (e.g., `EmagShoppingPage.js`)
- `TEST_DESIGN.md` — test design notes
