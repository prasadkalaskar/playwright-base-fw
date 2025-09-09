// 📁 playwright.config.ts
console.log("✅ Custom Playwright config loaded");

import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'results/junit-report.xml' }],
  ],

  use: {
    headless: process.env.CI ? true : false, // 👈 headless only in CI
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});
