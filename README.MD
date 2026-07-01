# saucedemo-e2e-tests

Playwright test suite automating the SauceDemo purchase flow, login validation, and negative test cases — built for a QA Team Lead technical assessment.

## What's covered

- **Login validation** (`tests/specs/checkoutFlow.spec.js`) — verifies login page elements, successful login with valid credentials, and the correct error message on invalid password.
- **Purchase flow** (`tests/specs/checkoutFlow.spec.js`) — logs in, dynamically identifies and adds the two cheapest items to the cart, completes checkout, and verifies the order confirmation page.
- **Negative test cases** (`tests/specs/negativeTestCase.spec.js`) — covers empty credentials, empty password, locked-out user, and missing checkout field scenarios.

## Structure

```
QA_Technical-Assesment/
├── tests/
│   ├── pages/                   # Page Object Model
│   │   ├── login.js             # Auth class — login, navigation, verification
│   │   ├── inventoryPage.js     # InventoryPage class — sorting, add to cart
│   │   └── cartPage.js          # CartPage + CheckoutPage classes
│   └── specs/
│       ├── fixtures.js          # Shared test credentials
│       ├── checkoutFlow.spec.js # Login + full purchase flow tests
│       └── negativeTestCase.spec.js # Negative / error state tests
├── playwright.config.js
└── package.json
```

POM was chosen over inline locators so that if SauceDemo's markup changes, only the page object needs updating — not every test. The "two cheapest items" logic reads prices off the page dynamically rather than hardcoding product names, so the test stays valid if the catalog changes.

## Setup

```bash
git clone <this-repo>
cd QA_Technical-Assesment
npm install
npx playwright install --with-deps chromium
```

## Run

Run all tests (headless):

```bash
npx playwright test
```

Run headed (visible browser) for debugging:

```bash
npx playwright test --headed
```

Run a specific spec file:

```bash
npx playwright test tests/specs/checkoutFlow.spec.js
npx playwright test tests/specs/negativeTestCase.spec.js
```

View the HTML report after a run:

```bash
npx playwright show-report
```

## Notes

Tests target the live public demo at https://www.saucedemo.com — no environment variables or secrets needed beyond the credentials provided in the assessment brief.
