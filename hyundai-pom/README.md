# Hyundai KSA — Playwright POM Automation

A clean re-implementation of the Hyundai KSA test suite using the **Page Object Model (POM)** design pattern.

---

## Project Structure

```
hyundai-pom/
├── pages/                    # Page Object classes
│   ├── BasePage.ts           # Shared helpers (navigate, waitForLoad, dismissCookie, …)
│   ├── HomePage.ts           # Home page interactions & assertions
│   ├── LoginPage.ts          # Login form interactions & assertions
│   ├── ModelPage.ts          # Model/car-listing page + openConfigurator()
│   ├── ConfiguratorPage.ts   # Step-wizard navigation + payment entry
│   └── PaymentPage.ts        # Payment method selection, file upload, submission
│
├── fixtures/
│   └── hyundaiFixtures.ts    # Playwright test.extend() — injects all POMs + ENV
│
├── tests/                    # Spec files (clean, readable, no raw selectors)
│   ├── auth.spec.ts          # TC-4, TC-5, TC-6
│   ├── homepage.spec.ts      # TC-7, TC-8, TC-9, TC-16, TC-18
│   ├── configurator.spec.ts  # TC-10, TC-44, TC-45
│   ├── payment.spec.ts       # TC-13, TC-31, TC-33, TC-34 + all pending/fixme
│   └── e2e-smoke.spec.ts     # Full non-destructive smoke + optional destructive flow
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .env.example
└── .gitignore
```

---

## Setup

```bash
cd hyundai-pom
npm install
npx playwright install chromium
```

Copy and fill in your credentials:

```bash
cp .env.example .env
# Edit .env and fill HYUNDAI_EMAIL and HYUNDAI_PASSWORD
```

---

## Running Tests

| Command | Description |
|---|---|
| `npm test` | Run all tests (headless) |
| `npm run test:headed` | Run all tests with visible browser |
| `npm run test:auth` | Auth tests only (TC-4, TC-5, TC-6) |
| `npm run test:homepage` | Homepage tests only (TC-7, TC-8, TC-9, TC-16, TC-18) |
| `npm run test:configurator` | Configurator tests only (TC-10, TC-44, TC-45) |
| `npm run test:payment` | Payment tests only (TC-13, TC-31, TC-33, TC-34) |
| `npm run test:e2e` | Full smoke flow (non-destructive) |
| `npm run test:e2e:headed` | Full smoke flow with visible browser |
| `npm run report` | Open the last HTML report |

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `HYUNDAI_BASE_URL` | `https://hyundaiksa.staging.paralleltech.solutions` | Site base URL |
| `HYUNDAI_DEALER_PATH` | `/ar/mynaghi` | Dealer path prefix |
| `HYUNDAI_MODEL_SLUG` | `santa-fe` | Model to test |
| `HYUNDAI_EMAIL` | *(required for login tests)* | Login email |
| `HYUNDAI_PASSWORD` | *(required for login tests)* | Login password |
| `HYUNDAI_RUN_DESTRUCTIVE` | `false` | Set to `true` to run the full bank-transfer submission flow |

---

## Design Decisions

- **BasePage** holds all generic helpers so page objects stay DRY.
- **Fixtures** (`hyundaiFixtures.ts`) use `test.extend()` to inject page objects — no manual `new` in tests.
- **Tests skip gracefully** when credentials are missing (`test.skip`).
- **Pending cases** are tracked with `test.fixme()` and a reason, preserving the Testmo TC IDs.
- **E2E smoke** is non-destructive by default; the destructive path requires an explicit env flag.
