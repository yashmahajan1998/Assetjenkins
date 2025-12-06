import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoservicebroker.preproduction.utilizecore.com/login');
  await page.getByRole('textbox', { name: 'Email or Phone* Email or' }).click();
  await page.getByRole('textbox', { name: 'Email or Phone* Email or' }).fill('yash.mahajan@utilizecore.com');
  await page.getByRole('textbox', { name: 'Email or Phone* Email or' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password* Password*' }).click();
  await page.getByRole('textbox', { name: 'Password* Password*' }).fill('Admin#123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.goto('https://demoservicebroker.preproduction.utilizecore.com/work-orders');
  await page.getByRole('listitem').filter({ hasText: 'More' }).locator('i').click();
  await page.locator('#v-list-group--id-parent-4 > .v-list-item__append > .mdi-chevron-down').click();
  await page.getByRole('link', { name: 'Assets' }).click();
  await page.locator('.v-btn.v-btn--flat.v-btn--slim.v-theme--light.bg-primary.v-btn--density-default').first().click();
  await page.getByRole('option', { name: 'Decommission' }).click();
  await page.getByRole('textbox', { name: 'Decommissioned Reason' }).click();
  await page.getByRole('textbox', { name: 'Decommissioned Reason' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Decommissioned Reason' }).fill('Test');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.locator('tr:nth-child(3) > .v-data-table__td.v-data-table-column--fixed-end > .v-btn-group > .v-btn.v-btn--flat.v-btn--slim').click();
  await page.locator('.v-btn.v-btn--flat.v-btn--slim.v-theme--light.bg-primary.v-btn--density-default').first().click();
  await page.getByRole('button', { name: 'RECOMMISSION' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
});