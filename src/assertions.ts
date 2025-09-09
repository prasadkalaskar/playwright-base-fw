import { expect, Locator } from '@playwright/test';
import { LocatorDefinition } from './types';  // adjust path if needed

export const Assertions = {
  assertVisible: async (element: Locator, locator: LocatorDefinition) => {
    try {
      await expect(element).toBeVisible({ timeout: locator.timeout ?? 5000 });
    } catch (error) {
      console.error(`[assertVisible] Element not visible: ${locator.type}=${locator.value}`);
      throw error;
    }
  },

  assertTextEquals: async (element: Locator, expected: string, locator: LocatorDefinition) => {
    try {
      const actual = await element.innerText();
      expect(actual).toBe(expected);
    } catch (error) {
      console.error(`[assertTextEquals] Expected "${expected}" but got different value for ${locator.type}=${locator.value}`);
      throw error;
    }
  }
};
