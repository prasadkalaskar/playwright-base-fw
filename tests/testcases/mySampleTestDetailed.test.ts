// 📁 tests/testcases/mySampleTest.test.ts

import { test, expect } from '@playwright/test';
import { bankFlows } from '../keywords/bankFlows';
import { TestContext } from '../../src/TestContext';
import { Logger } from '../../src/logger';

test.describe('@smoke Hypotheken Journey', () => {

  test.beforeEach(async ({ page }, testInfo) => {
    // Extract tags from test title (like @smoke, @regression)
    const tags = testInfo.title.match(/@\w+/g)?.map(tag => tag.replace('@', '')) ?? [];

    // Initialize TestContext (acts like a global test memory/log)
    TestContext.init({
      testId: `TC_${testInfo.repeatEachIndex}_${Date.now()}`,
      scenarioName: testInfo.title,
      testUser: 'qa_user_1',
      currentPageName: 'BankHomePage',
      tags: tags,
    });

    Logger.step(`▶ STARTING TEST: ${TestContext.testId} | ${TestContext.scenarioName}`);

    // Optional: Navigate to homepage upfront
    await page.goto('https://www.rabobank.nl');
  });

  test.afterEach(async ({}, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      Logger.error(`❌ FAILED: ${TestContext.testId} | Page: ${TestContext.currentPageName}`);
    } else {
      Logger.step(`✅ PASSED: ${TestContext.testId}`);
    }
  });

  test('Navigate to Hypotheken section from homepage @smoke', async ({ page }) => {
    const flow = new bankFlows(page);
    await flow.openBankPageAndGoToHypotheken(); // 🔄 Your keyword method
  });

});
