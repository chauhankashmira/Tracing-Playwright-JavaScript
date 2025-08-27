import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/index.html');
  await page.getByRole('link', { name: 'Log in' }).click();

  await expect(page.locator('#loginusername')).toBeVisible();

  await page.locator('#loginusername').fill('chauhankashmira@yahoo.co.uk');
  await page.locator('#loginpassword').fill('Smartbaby1');
  await page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click();

  await expect(page.locator('#logout2')).toBeVisible();
});
