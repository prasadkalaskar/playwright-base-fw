import { test } from '@playwright/test';
import { bankFlows } from '../keywords/bankFlows';

test.describe('@smoke @hypotheken', () => {
test('Navigate to Hypotheken section from homepage', async ({ page }) => {
  const flow = new bankFlows (page);
  await flow.openBankPageAndGoToHypotheken();
});
});
