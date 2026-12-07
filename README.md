# PWdemo — Playwright TypeScript POM Framework

A maintainable Playwright + TypeScript automation framework built around the **Page Object Model (POM)** with component objects, custom Playwright fixtures, centralized test data, strict TypeScript checking, ESLint, and Allure Report 3 integration.

## Framework Overview

- **Test Runner:** `@playwright/test`
- **Language:** TypeScript (strict mode via `tsconfig.json`)
- **Linting:** ESLint with `typescript-eslint` and `eslint-plugin-playwright`
- **Reporting:** Playwright HTML Reporter + Allure Playwright (`allure-playwright`) + Allure Report 3 (`allure`)
- **CI/CD:** GitHub Actions (`.github/workflows/playwright.yml`)

### Architecture

```text
Test Specs (tests/) → Custom Fixtures (fixtures/test.ts) → Page & Component Objects (pages/) → Playwright APIs
```

- **`pages/automation-practice/`**: Contains `AutomationPracticePage` (page-level navigation, main headings, and composition) and cohesive section components under `components/` (`DataEntryForm`, `DatePickerSection`, `FileUploadSection`).
- **`fixtures/test.ts`**: Extends Playwright's `test` with a lazy, test-scoped `automationPracticePage` fixture.
- **`test-data/`**: Centralized typed test data (`form-data.ts`) and deterministic upload fixtures (`files/`).
- **`tests/`**:
  - `tests/ui/`: UI test suites grouped by functional area (`homepage.spec.ts`, `data-entry-form.spec.ts`, `date-picker.spec.ts`, `file-upload.spec.ts`) covering `TAP-001` through `TAP-020`.
  - `tests/api/`: API test suites (`create-user.spec.ts`).
- **`learning/`**: Preserved pre-refactoring practice scripts (excluded from Playwright test discovery and lint/typecheck).

## Installation

```bash
npm ci
npx playwright install chromium
```

*(Optional)* Copy `.env.example` to `.env` or export `BASE_URL` in your shell to override the target URL (`https://testautomationpractice.blogspot.com/` by default).

## Running Tests

```bash
npm test                 # Run all UI and API tests in headless Chromium
npm run test:ui-suite    # Run only UI tests (tests/ui)
npm run test:api         # Run only API tests (tests/api)
npm run test:headed      # Run tests with visible browser window
npm run test:ui          # Open Playwright UI Mode
npm run test:debug       # Run tests with Playwright Inspector
```

## Type Checking and Linting

```bash
npm run typecheck        # Run strict TypeScript check (tsc --noEmit)
npm run lint             # Run ESLint across pages, fixtures, test-data, tests, and config
```

## Reports

Raw results and generated HTML reports are stored in gitignored directories:
- **`test-results/`**: Failure traces, screenshots, and videos.
- **`playwright-report/`**: Playwright's built-in HTML report.
- **`allure-results/`**: Raw Allure JSON result files and attachments emitted during test execution.
- **`allure-report/`**: Generated Allure 3 static HTML report.

```bash
npm run report:playwright        # Open Playwright HTML report
npm run report:allure:generate   # Generate Allure HTML report from ./allure-results
npm run report:allure:open       # Serve and open ./allure-report in browser
npm run clean:results            # Explicitly clear ./allure-results and ./test-results
```

*(Tip: When running tests + Allure generation in one command, separate them with `;` so reports still generate if a test fails: `npm test ; npm run report:allure:generate`.)*

## Adding a New Test

1. **Identify the test case** in `TEST_CASES_testautomationpractice.md` (keep the `TAP-XXX` ID in the test title).
2. **Locate or create the component object** under `pages/automation-practice/components/` and expose it via `AutomationPracticePage` if it belongs to a new page section.
3. **Add centralized locators and interaction methods** in the component object using accessible Playwright locators (`getByRole`, `getByLabel`, `getByPlaceholder`, or scoped `locator`).
4. **Add reusable test inputs** to `test-data/form-data.ts` (or deterministic files under `test-data/files/`).
5. **Write the spec** under `tests/ui/` (importing `{ test, expect }` from `../../fixtures/test`) or `tests/api/`.
6. **Organize actions and verifications** with `test.step()` and web-first `expect(...)` assertions.
7. **Verify quality gates and reports**:
   ```bash
   npm run typecheck
   npm run lint
   npm test
   npm run report:allure:generate
   ```
## Jenkins CI

This project uses Jenkins Pipeline to execute Playwright tests,
TypeScript checks, ESLint, and generate Allure reports.