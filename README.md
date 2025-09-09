# 🧪 Playwright Base Test Framework

Welcome to the Playwright automation framework for UI test development.  
This is a **modular, scalable, and extensible base framework** designed to help squads rapidly build, maintain, and execute E2E test cases.

---

## 📁 Project Structure

```
base-fw-full/
├── src/                        # Base framework (core engine)
│   ├── elementActions.ts       # Standardized click/set/assert helpers
│   ├── getElement.ts           # Central locator resolver using LocatorDefinition
│   ├── errorHandler.ts         # Centralized try/catch and screenshot logging
│   ├── logger.ts               # Console + JUnit log steps
│   ├── types.ts                # Custom LocatorDefinition structure
│   └── index.ts                # Public API exports

├── tests/
│   ├── testcases/              # Actual .test.ts files for scenarios
│   ├── pages/                  # Page Object files
│   └── keywords/               # Business flow keywords (e.g., login, navigate)

├── playwright.config.ts       # Project-wide config (reporters, browser, etc.)
├── tsconfig.json              # TypeScript paths & compilation
├── package.json               # Dependencies & NPM scripts
└── README.md                  # This file
```

---

## 🚀 Getting Started

### 🔧 Install Dependencies

```bash
npm install
```

### 📥 Install Browsers (first time only)

```bash
npx playwright install
```

---

## ▶️ Run Tests

### 🔹 Run all tests

```bash
npx playwright test
```

### 🔹 Run a specific test file

```bash
npx playwright test tests/testcases/mySampleTest.test.ts
```

### 🔹 Run in debug mode (headed browser + inspector)

```bash
npx playwright test --debug
```

### 🔹 Run with visible browser (headed mode)

```bash
npx playwright test --headed
```

---

## 📊 View HTML Report

```bash
npx playwright show-report
```

Or open manually:  
➡️ `./playwright-report/index.html`

---

## 🧪 Writing a Test Case (Minimal Example)

```ts
import { test } from '@playwright/test';
import { bankFlows } from '../keywords/bankFlows';

test('Navigate to Hypotheken section from homepage', async ({ page }) => {
  await bankFlows.openBankPageAndGoToHypotheken(page);
});
```

---

## 💡 LocatorDefinition Quick Reference

Use `LocatorDefinition` to define elements centrally in Page Objects:

```ts
const berekenBtn: LocatorDefinition = {
  type: 'role',
  value: 'link',
  roleOptions: { name: 'Bereken je hypotheek' },
  description: 'Primary button on hero section',
  nth: 0   // (optional) use if multiple matches
};
```

---

## ✅ Features

- 🔁 Centralized element actions (`clickElement`, `setText`, `assertTextEquals`)
- 🧱 Page Object Model (POM)
- 🔍 Rich Locator support: role, text, label, xpath, id, testId, etc.
- 📸 Screenshots & video on failure
- 🧪 HTML + JUnit test reports
- 🛠️ Headless + Headed browser modes
- 💥 ErrorHandler with logging and screenshot support
- 🧾 Logs visible in CI (via system-out in JUnit)

---

## 📤 Output Folders

| Folder | Contents |
|--------|----------|
| `playwright-report/` | HTML report for manual inspection |
| `results/` | JUnit XML report (`junit-report.xml`) |
| `test-results/` | Screenshots, videos, trace files |

---

## 🧪 Test Creation Workflow (Recommended)

1. Create a Page Object in `tests/pages/`
2. Add relevant `LocatorDefinition`s
3. Add business logic (flows) in `tests/keywords/`
4. Write `.test.ts` file in `tests/testcases/`
5. Run & validate with:

   ```bash
   npm test
   ```

---

## 📬 Questions / Issues

For help, raise a ticket in JIRA or reach out to the QA CoE team.

> ✅ **This framework is actively maintained.**
> Please follow the structure and reuse existing flows where possible before creating new ones.