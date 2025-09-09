// base/ScreenshotHelper.ts

import { Page } from '@playwright/test';
import { mkdirSync, existsSync } from 'fs';
import { TestContext } from './TestContext';
import { ReporterHooks } from './ReporterHooks';

export const ScreenshotHelper = {
  /**
   * Captures a full-page screenshot when an error occurs.
   * Saves to ./screenshots and attaches to report (if enabled).
   */
  async captureOnError(page: Page, label: string) {
    const dir = './screenshots';

    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }

    const sanitizedLabel = label.replace(/[^a-zA-Z0-9-_]/g, '_');
    const testId = TestContext.testId || 'unknownTest';
    const filename = `${testId}_${sanitizedLabel}.png`;
    const fullPath = `${dir}/${filename}`;

    await page.screenshot({ path: fullPath, fullPage: true });

    // Optional: attach to reporter
    ReporterHooks.attachScreenshot?.(label, fullPath);
  }
};
