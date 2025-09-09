import { Page } from '@playwright/test';
import { LocatorDefinition } from './types';
import { getElement } from './getElement';
import { Assertions } from './assertions';
import { withErrorHandling } from './errorHandler';

// Utility to ensure meaningful logging
const describe = (locator: LocatorDefinition): string => {
  return locator.description ?? `${locator.type}=${locator.value}`;
};

export const ElementActions = {
  clickElement: async (page: Page, locator: LocatorDefinition) => {
    const element = getElement(page, locator);

    await element.waitFor({
      ...(locator.waitFor && { state: locator.waitFor }),
      ...(locator.timeout && { timeout: locator.timeout }),
    });

    await withErrorHandling('Click', page, describe(locator), async () => {
      const isEnabled = await element.isEnabled();
      if (!isEnabled) {
        throw new Error(`Element [${locator.type}=${locator.value}] is not enabled — cannot click`);
      }
      await element.click();
    });
  },

  setText: async (page: Page, locator: LocatorDefinition, value: string) => {
    const element = getElement(page, locator);

    await element.waitFor({
      ...(locator.waitFor && { state: locator.waitFor }),
      ...(locator.timeout && { timeout: locator.timeout }),
    });

    await withErrorHandling('SetText', page, describe(locator), async () => {
      await element.fill(value);
    });
  },

  selectDropdown: async (page: Page, locator: LocatorDefinition, option: string) => {
    const element = getElement(page, locator);

    await element.waitFor({
      ...(locator.waitFor && { state: locator.waitFor }),
      ...(locator.timeout && { timeout: locator.timeout }),
    });

    await withErrorHandling('SelectDropdown', page, describe(locator), async () => {
      await element.selectOption({ label: option });
    });
  },

  checkElement: async (page: Page, locator: LocatorDefinition) => {
    const element = getElement(page, locator);

    await element.waitFor({
      ...(locator.waitFor && { state: locator.waitFor }),
      ...(locator.timeout && { timeout: locator.timeout }),
    });

    await withErrorHandling('CheckElement', page, describe(locator), async () => {
      await element.check();
    });
  },

  uncheckElement: async (page: Page, locator: LocatorDefinition) => {
    const element = getElement(page, locator);

    await element.waitFor({
      ...(locator.waitFor && { state: locator.waitFor }),
      ...(locator.timeout && { timeout: locator.timeout }),
    });

    await withErrorHandling('UncheckElement', page, describe(locator), async () => {
      await element.uncheck();
    });
  },

  getText: async (page: Page, locator: LocatorDefinition): Promise<string> => {
    const element = getElement(page, locator);

    await element.waitFor({
      ...(locator.waitFor && { state: locator.waitFor }),
      ...(locator.timeout && { timeout: locator.timeout }),
    });

    let result = '';
    await withErrorHandling('GetText', page, describe(locator), async () => {
      result = await element.innerText();
    });
    return result;
  },

  isEnabled: async (page: Page, locator: LocatorDefinition): Promise<boolean> => {
    const element = getElement(page, locator);
    return await element.isEnabled(); // No logging required
  },

  verifyVisible: async (page: Page, locator: LocatorDefinition) => {
    const element = getElement(page, locator);

    await withErrorHandling('VerifyVisible', page, describe(locator), async () => {
      await Assertions.assertVisible(element, locator);
    });
  },

  assertTextEquals: async (page: Page, locator: LocatorDefinition, expected: string) => {
    const element = getElement(page, locator);

    await withErrorHandling('AssertTextEquals', page, describe(locator), async () => {
      await Assertions.assertTextEquals(element, expected, locator);
    });
  }
};
