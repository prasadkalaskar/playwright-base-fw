import { Page } from '@playwright/test';

import { BankHomePage } from '../pages/BankHomePage';
import { HypothekenPage } from '../pages/HypothekenPage';
import { HypotheekBerekeningPage } from '../pages/HypotheekBerekeningPage';

export class bankFlows {
  constructor(private page: Page) {}

  async openBankPageAndGoToHypotheken() {
    const homePage  = new BankHomePage(this.page);
    const hypothekenPage  = new HypothekenPage(this.page);
    const hypotheekBerekeningPage = new HypotheekBerekeningPage(this.page);

    await homePage.navigate();
    await homePage.acceptCookiesIfVisible();
    await homePage.clickMortgageMenu();

    await hypothekenPage.navigateToBerekeningPage();

    await hypotheekBerekeningPage.enterBrutoInkomen('100000');
    await hypotheekBerekeningPage.enterPartnerInkomen();
    await hypotheekBerekeningPage.clickRekenVerder();

    await hypotheekBerekeningPage.answerJaOpVraag();         //
    await hypotheekBerekeningPage.enterLeeftijd('37');
    await hypotheekBerekeningPage.clickVolgende();           //

    await hypotheekBerekeningPage.selectLoondienst();
    await hypotheekBerekeningPage.clickVolgende();           // 

    await hypotheekBerekeningPage.answerNietZelfBouwen();
    await hypotheekBerekeningPage.clickVolgende();           // 

    await hypotheekBerekeningPage.assertMaxHypotheek('189.935');
    

  }
}
