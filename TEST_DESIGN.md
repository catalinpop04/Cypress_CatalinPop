# Part 3 | TEST_DESIGN

## Why this structure
- **Keep tests readable**: Specs in `cypress/e2e/*.cy.js` focus on the user flow, while `cypress/support/pages/EmagShoppingPage.js` hides the UI details. That way tests stay easy to scan.
- **Use fixtures for data**: `cypress/fixtures/*.json` (like `emagCart.json`, `activityNumbers.json`) keeps the data and selectors in one place, so updates are quick.
- **Shared helpers**: `cypress/support/commands.js` has common steps (like cookie dismiss) to avoid copy‑paste.
- **Clear assertions**: `Scenario5.cy.js` and the eMAG flow assert visible UI and expected values so failures are easier to understand.
- **Linear flow**: `emag.cy.js` follows a simple user journey, which makes failures easy to trace in CI logs.

## What I would add with 2 more hours
- **Add `data-cy` attributes** on AirportLabs pages so selectors don’t depend on text/CSS.
- **Intercept key calls** where possible to cut flakiness and avoid timing issues.
- **Split Scenario5** into a few smaller tests (hero, list, role open, apply link) so it’s obvious what failed.
- **Scope selectors** inside the careers list container to avoid random text matches.
- **Add a negative check** for the mailto bug (e.g., assert it’s not `#wf-form-Job-Form` with a clear message).

## Easy vs fragile to maintain
**Easy to maintain**
- `Scenario5.cy.js`: Text-based checks are easy to read and match what a user sees.
- `commands.js`: Centralized helpers mean fewer places to update.
- `activityNumbers.json`: Simple fixture data is quick to tweak.

**Fragile**
- `emagCart.json` selectors: Lots of deep CSS and `nth-child` selectors can break easily.
- `EmagShoppingPage.js`: Tied to specific product IDs and layout, so small UI changes can break it.

