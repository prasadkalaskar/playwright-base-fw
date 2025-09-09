import { Page } from '@playwright/test';
import { ElementActions, LocatorDefinition } from 'base-fw';



export class HypotheekBerekeningPage {
  constructor(private page: Page) {}

  private jaarinkomenTextbox: LocatorDefinition = {
    type: 'role', 
    value: 'textbox',
    roleOptions: { name: 'Je bruto jaarinkomen' },
    description: 'Textbox for bruto jaarinkomen',
    timeout:1000
  };

  private partnerInkomenTextbox: LocatorDefinition = {
    type: 'role',
    value: 'textbox',
    roleOptions: { name: 'Bruto jaarinkomen partner' },
    description: 'Textbox for partner inkomen'
  };

  private rekenVerderButton: LocatorDefinition = {
    type: 'role',
    value: 'button',
    roleOptions: { name: 'Reken verder' },
    description: 'Button to calculate hypotheek'
  };

  private radioJa: LocatorDefinition = {
    type: 'role',
    value: 'radio',
    roleOptions: { name: 'Ja' },
    description: 'Radio button for Ja'
  };

  private leeftijdTextbox: LocatorDefinition = {
    type: 'role',
    value: 'textbox',
    roleOptions: { name: 'Wat is je leeftijd? Toon pop-' },
    description: 'Textbox for age'
  };

  private volgendeButton: LocatorDefinition = {
    type: 'role',
    value: 'button',
    roleOptions: { name: 'Volgende' },
    description: 'Button to proceed to next step'
  };

    private loondienstOption: LocatorDefinition = {
    type: 'role',
    value: 'radio',
    roleOptions: { name: 'Loondienst' },
    description: 'Radio button for Loondienst (employment)'

  };


  private radioNee: LocatorDefinition = {
    type: 'role',
    value: 'radio',
    roleOptions: { name: 'Nee' },
    description: 'Radio button for Nee'
  };

  // NOTE: Final result is better checked without LocatorDefinition
    private maxHypotheekText: LocatorDefinition = {
    type: 'text',
    value: '189.935',
    description: 'Final max hypotheek amount'
  };


  // Actions


  async enterBrutoInkomen(value: string) {
    //await ElementActions.setText(this.page, this.jaarinkomenTextbox, '');
    //await ElementActions.setText(this.page, this.jaarinkomenTextbox, value);

  }

  async enterPartnerInkomen() {
    await ElementActions.clickElement(this.page, this.partnerInkomenTextbox);
  }

  async clickRekenVerder() {
    await ElementActions.clickElement(this.page, this.rekenVerderButton);
  }

  async answerJaOpVraag() {
    await ElementActions.clickElement(this.page, this.radioJa);
  }

  async enterLeeftijd(value: string) {
    await ElementActions.setText(this.page, this.leeftijdTextbox, value);
  }

  async clickVolgende() {
    await ElementActions.clickElement(this.page, this.volgendeButton);
  }

  async selectLoondienst() {
    await ElementActions.clickElement(this.page, this.loondienstOption);
  }

  async answerNietZelfBouwen() {
    await ElementActions.clickElement(this.page, this.radioNee);
  }

  async assertMaxHypotheek(expected: string) {
    await ElementActions.assertTextEquals(this.page, this.maxHypotheekText, expected);

  }
}