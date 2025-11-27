import { test, expect } from '@playwright/test';


test('Create Asset', async ({ page }) => {
  await page.goto('https://demoservicebroker.preproduction.utilizecore.com/login');
  await page.getByRole('textbox', { name: 'Email or Phone* Email or' }).click();
  await page.getByRole('textbox', { name: 'Email or Phone* Email or' }).fill('yash.mahajan@utilizecore.com');
  await page.getByRole('textbox', { name: 'Password* Password*' }).click();
  await page.getByRole('textbox', { name: 'Password* Password*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Password* Password*' }).fill('Admin#123');
  await page.getByRole('button', { name: 'Login' }).click();
//   await page.goto('https://demoservicebroker.preproduction.utilizecore.com/work-orders');
  await page.locator('div:nth-child(5) > .v-list-item__content > .v-row').click();
  await page.locator('#v-list-group--id-parent-4 > .v-list-item__append > .mdi-chevron-down').click();
  await page.getByRole('link', { name: 'Assets' }).click();
  await page.getByRole('button', { name: 'CREATE ASSET' }).click();
  await page.getByRole('combobox', { name: 'Type * Type *' }).click();
  await page.getByRole('combobox', { name: 'Type * Type *' }).click();
  await page.getByText('Microwave', { exact: true }).click();
  await page.getByRole('textbox', { name: 'Asset Name* Asset Name*' }).fill('Microwave- ');
  await page.getByRole('textbox', { name: 'Asset Name* Asset Name*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Asset Name* Asset Name*' }).fill('Microwave- Test ');
  await page.getByRole('textbox', { name: 'Asset Name* Asset Name*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Asset Name* Asset Name*' }).fill('Microwave- Test Asset');
  await page.getByRole('combobox', { name: 'Site * Site *' }).click();
  await page.getByRole('option', { name: 'KinderCare' }).click();
  await page.getByRole('combobox', { name: 'Floor Floor' }).click();
//   await page.getByRole('option', { name: 'Sub-Cellar 7' }).click();
  await page.getByRole('combobox', { name: 'Physical Location Physical' }).click();
//   await page.getByRole('option', { name: 'Test 12' }).click();
//   await page.getByRole('option', { name: 'Test 12' }).click();
  await page.getByRole('button', { name: 'SAVE' }).click();
  await page.locator('.v-btn.v-btn--icon.v-theme--light.v-btn--density-default.v-btn--size-large').click();
});
