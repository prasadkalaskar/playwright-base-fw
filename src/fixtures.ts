// 📁 fixtures.ts
import { test as baseTest } from '@playwright/test';

export const test = baseTest.extend({
  // You can override or inject things here, but keep it generic
  page: async ({ page }, use) => {
    // Optional: You can setup cookies, login state, or storage state here
    await use(page);
    // Optional cleanup
  },
});
