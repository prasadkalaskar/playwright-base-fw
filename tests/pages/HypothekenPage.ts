import { Page, expect } from '@playwright/test';
import { LocatorDefinition, ElementActions } from 'base-fw';

export class HypothekenPage {
  constructor(private page: Page) {}


    private eersteHuisLink: LocatorDefinition = {
    type: 'role',
    value: 'link',
    roleOptions: { name: 'Eerste huis kopen' },
    description: 'Eerste huis kopen link'
  };

  private watIsHypotheekLink: LocatorDefinition = {
    type: 'role',
    value: 'link',
    roleOptions: { name: 'Wat is een hypotheek' },
    description: 'Wat is een hypotheek link'
  };

  private berekenHypotheekLink: LocatorDefinition = {
    type: 'role',
    value: 'link',
    roleOptions: { name: 'Bereken je hypotheek' },
    description: 'Primary Bereken Je Hypotheek Button',
    nth: 0
  };

  async navigateToBerekeningPage() {
    await ElementActions.clickElement(this.page, this.eersteHuisLink);
    await ElementActions.clickElement(this.page, this.watIsHypotheekLink);
    await ElementActions.clickElement(this.page, this.berekenHypotheekLink);
  }

}
