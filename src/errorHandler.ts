import { Page } from '@playwright/test';
import { Logger } from './logger';
import { ScreenshotHelper } from './screenshotHelper';

/**
 * Wraps any element action (e.g., click, fill) with logging, error handling, and screenshot capture.
 * 
 * @param actionName - Name of the action (e.g. "Click", "Fill", etc.)
 * @param page - Playwright Page object
 * @param locatorDescription - Human-readable element description
 * @param actionFn - Async function that performs the actual Playwright action
 */
export async function withErrorHandling(
  actionName: string,
  page: Page,
  locatorDescription: string,
  actionFn: () => Promise<void>
): Promise<void> {
  try {
    Logger.step(`🔄 Attempting ${actionName} on ${locatorDescription}`);
    
    await actionFn(); // Perform the actual element action
    
    Logger.elementAction(actionName, locatorDescription); // Log success
  } catch (err: any) {
    Logger.error(`${actionName} failed on ${locatorDescription}`);

    // Sanitize description for screenshot filename (remove invalid characters)
    const safeName = locatorDescription.replace(/[^a-zA-Z0-9-_]/g, '_');
    await ScreenshotHelper.captureOnError(page, `${actionName}_${safeName}`);

    // Re-throw error with more context
    throw new Error(`${actionName} failed on ${locatorDescription}: ${err.message}`);
  }
}

// ✅ Export a centralized object for teams who prefer that
export const ErrorHandler = {
  withErrorHandling
};
