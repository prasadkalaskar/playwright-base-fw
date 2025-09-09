import { Page, Locator } from '@playwright/test';
import { LocatorDefinition } from './types';

export function getElement(page: Page, locator: LocatorDefinition): Locator {
  let element: Locator;

  switch (locator.type) {
    case 'css':
      element = page.locator(locator.value);
      break;

    case 'text':
      element = page.getByText(locator.value);
      break;

    case 'role':
      if (!locator.roleOptions)
        throw new Error(`Missing roleOptions for role locator: ${locator.value}`);
      element = page.getByRole(locator.value as any, locator.roleOptions);
      break;

    case 'xpath':
      element = page.locator(`xpath=${locator.value}`);
      break;

    case 'id':
      element = page.locator(`#${locator.value}`);
      break;

    case 'label':
      element = page.getByLabel(locator.value);
      break;

    case 'placeholder':
      element = page.getByPlaceholder(locator.value);
      break;

    case 'alt':
      element = page.getByAltText(locator.value);
      break;

    case 'title':
      element = page.getByTitle(locator.value);
      break;

    case 'testId':
      element = page.getByTestId(locator.value);
      break;

    default:
      throw new Error(`Unsupported locator type: ${locator.type}`);
  }

  if (locator.nth !== undefined) {
    element = element.nth(locator.nth);
  }
  return element;
}
