import { Page } from '@playwright/test';
import { LocatorDefinition, ElementActions } from 'base-fw';

export class BankHomePage {
  constructor(private page: Page) {}

 private mortgageMenu: LocatorDefinition = {
  type: 'role',
  value: 'link',
  roleOptions: { name: 'Hypotheken' },
  description: 'Main navigation menu to Hypotheken'
};


  private acceptCookiesButton: LocatorDefinition = {
    type: 'role',
    value: 'button',
    roleOptions: { name: 'ACCEPTEREN' },
    description: 'Accept cookies button on homepage'
  };



  async clickMortgageMenu() {
    await ElementActions.clickElement(this.page, this.mortgageMenu);
  }

  async navigate() {
  await this.page.goto('https://www.rabobank.nl');
 }

 async acceptCookiesIfVisible() {
  try {
    await ElementActions.clickElement(this.page, this.acceptCookiesButton);
  } catch (err) {
    // Optional: silently skip if not visible
    console.warn('Cookies banner not shown, skipping...');
  }
}



}
