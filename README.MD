# saucedemo-e2e-tests

Playwright test suite automating the SauceDemo purchase flow, login validation, and negative test cases built for a QA Team Lead technical assessment.

## What's covered

- **Login validation** (`tests/specs/checkoutFlow.spec.js`) : verifies login page elements, successful login with valid credentials, and the correct error message on invalid password.
- **Purchase flow** (`tests/specs/checkoutFlow.spec.js`) : logs in, dynamically identifies and adds the two cheapest items to the cart, completes checkout, and verifies the order confirmation page.
- **Negative test cases** (`tests/specs/negativeTestCase.spec.js`): covers empty credentials, empty password, locked-out user, and missing checkout field scenarios.

## Structure

```
QA_Technical-Assesment/
├── tests/
│   ├── pages/
│   │   ├── login.js
│   │   ├── inventoryPage.js
│   │   └── cartPage.js
│   └── specs/
│       ├── fixtures.js
│       ├── checkoutFlow.spec.js
│       └── negativeTestCase.spec.js
├── playwright.config.js
└── package.json
```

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

## What I'd add next

**Cart edge case coverage** — the current purchase flow test covers the happy path: add two items, go to cart, checkout. What isn't covered is cart state edge cases — for example, adding an item and then removing it before checkout to verify the cart correctly empties, or navigating away from the cart and coming back to confirm items persist. These aren't exotic scenarios; they're realistic user behaviour and worth having. They were a conscious scope cut to keep the suite focused on the core flow within the time available.

## Notes

Tests target the live public demo at https://www.saucedemo.com — no environment variables or secrets needed beyond the credentials provided in the assessment brief.
