📘 README 2 — DETAILED USER GUIDE (For QA/Test Engineers)
--------------------------------------------------------

### 📦 Playwright Automation Framework — Full Usage Guide

This document is for QA Engineers who will use, extend, and maintain the automation framework.

### ✅ Pre-requisites

- Node.js 18+ installed
- Playwright installed globally OR locally

```bash
npm install
npx playwright install
```

### 📁 Folder Breakdown

| Folder/File               | Purpose                                      |
|---------------------------|----------------------------------------------|
| `playwright.config.ts`    | Main config (reporters, headless, trace)     |
| `tests/testcases/`        | All test files live here                     |
| `src/logger.ts`           | Logger with `step()`, `error()`, etc.        |
| `src/TestContext.ts`      | Tracks test ID, name, user, page             |
| `src/assertions.ts`       | Central assertions (`assertTextEquals`, etc.)|
| `src/fixtures.ts`         | Optional: Extend `test` with login, context  |

### 🧪 How to Run Tests

```bash
# Run all tests with default config
npm run test

# Run smoke tests
npm run test:grep -- @smoke

# Run specific file
npx playwright test tests/testcases/mySampleTest.test.ts
```

### 📊 Reporting

| Tool        | Command                         | Output                                |
|-------------|----------------------------------|----------------------------------------|
| HTML Report| `npx playwright show-report`     | Open full dashboard in browser        |
| JUnit XML  | Output at `results/junit-report.xml` | For Jenkins or Azure DevOps pipelines |

### 🧰 Debugging Tools

| Feature        | Config Setting           | Description                          |
|----------------|--------------------------|--------------------------------------|
| Trace Viewer   | `trace: on-first-retry`  | Opens timeline if test fails once    |
| Screenshot     | `screenshot: only-on-failure` | Screenshot if test fails         |
| Video          | `video: retain-on-failure` | Keeps video on failures only        |

### 🏷️ Test Tagging

Add tags like `@smoke`, `@regression`, etc. in test title:

```ts
test('User login journey @smoke @login', async () => { ... });
```

Then run with:

```bash
npx playwright test --grep @login
```

### 🧩 Custom Utilities

- `Logger.step('...')` — adds a formatted step log
- `Logger.error('...')` — logs errors clearly
- `TestContext.init({ testId, scenarioName, ... })` — sets context per test

### 📂 Output Folders

| Folder               | Description                            |
|----------------------|----------------------------------------|
| `playwright-report/` | HTML test report                       |
| `results/`           | JUnit XML report for CI/CD             |
| `.cache/`            | Playwright internal cache              |

### 📋 Good Practices

- Always tag tests for selective runs
- Keep page locators inside PageObjects or `keywords/`
- Use assertions from `assertions.ts` (avoid raw `expect()` in test files)
- Track test progress using `Logger.step()`
- Use `TestContext` to log test IDs/user/page info

You're ready to automate reliably and readably!
Run your first test:

```bash
npm run test
npx playwright show-report
```