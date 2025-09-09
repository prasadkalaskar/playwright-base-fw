📘 README 1 — DEMO OVERVIEW (For Stakeholders or Team Presentation)
------------------------------------------------------------------

### 🚀 Playwright Base Automation Framework — DEMO OVERVIEW

This is a production-grade, scalable Playwright testing framework built with modular architecture, reusable components, and rich reporting. It's ideal for automating front-end journeys like the **Rabobank Hypotheken Flow**, and is designed to scale across teams and CI/CD.

### 🔍 What This Framework Does

- ✅ Automates browser interactions using **Playwright** (Chromium, Firefox, WebKit)
- ✅ Uses clean structure with **Page Objects**, **Keywords**, and **Assertions**
- ✅ Built-in support for:
  - 📄 HTML + JUnit Reports
  - 📸 Screenshots on failure
  - 🎥 Video recording on failure
  - 📈 Trace viewer for failed retries
- ✅ Centralized test context (`TestContext.ts`) for tracking state
- ✅ Tagged tests like `@smoke`, `@regression`, `@hypotheken`
- ✅ Runs with or without fixtures
- ✅ Configurable for local or CI

### 🧱 Folder Structure (Simplified)
```
base-fw-full/
├── playwright.config.ts         # Global config (reporters, trace, timeout)
├── tests/
│   └── testcases/               # All test specs
│       └── mySampleTest.test.ts
├── src/
│   ├── logger.ts                # Central logging utility
│   ├── TestContext.ts           # Test-level metadata & runtime state
│   ├── assertions.ts            # Reusable assertions
│   └── fixtures.ts              # (Optional) custom test object
├── results/                     # JUnit XML output
├── playwright-report/          # HTML test report
├── package.json
└── README.md
```

### ✅ Sample CLI Run
```bash
npm run test                     # Run all tests using config
npm run test:grep -- @smoke      # Run only smoke-tagged tests
npm run report                   # Open the latest HTML report
```

### ✅ Test Sample (Rabobank Hypotheken)
```ts
import { test, expect } from '@playwright/test';
import { bankFlows } from '../keywords/bankFlows';
import { TestContext } from '../../src/TestContext';
import { Logger } from '../../src/logger';

test.describe('@smoke Hypotheken Journey', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    TestContext.init({ ... });
    Logger.step(`▶ STARTING TEST: ...`);
    await page.goto('https://www.rabobank.nl');
  });

  test('Navigate to Hypotheken section from homepage @smoke', async ({ page }) => {
    const flow = new bankFlows(page);
    await flow.openBankPageAndGoToHypotheken();
  });
});
```

### 🧪 Output Example
```
▶ STARTING TEST: TC_0_1757449519216 | Navigate to Hypotheken section from homepage
✅ PASSED: TC_0_1757449519216
```

### 🔚 Summary

- Clean test structure
- Easy tagging & filtering
- HTML + CLI reporting
- Debugging with trace/video/screenshots
- Configurable for CI/CD

🎥 Want to demo it live?
```bash
npm run test:grep -- @smoke
npx playwright show-report
```