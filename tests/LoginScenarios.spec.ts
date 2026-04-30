import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://11239477-sb1.extforms.netsuite.com/app/site/hosting/scriptlet.nl?script=939&deploy=1&compid=11239477_SB1&ns-at=AAEJ7tMQUYmtexKNp6J9_xmg9CKsiVeeM1cb8Lntmn-TYhIVoTc&page=login&whence=');
  await expect(page.getByRole('img', { name: 'Logo' })).toBeVisible();

  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('ameer@dynasoftcloud.com');
  await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('Hamza@123');
  await page.locator('#togglePassword').click();
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.locator('.menu-title', { hasText: 'Dashboard' })).toBeVisible();
  //await expect(page.getByRole('row', { name: '4/24/2026 4/24/2026 10:07:00' })).toBeVisible();

  /*await page.getByRole('link', { name: 'EMP0010 Ameer Hamza' }).click();
  await expect(page.getByRole('link', { name: '         ' })).toBeVisible();

  await page.getByRole('link', { name: '    Dashboard' }).click();
  await expect(page.getByRole('row', { name: '4/24/2026 4/24/2026 10:07:00' })).toBeVisible();*/

  await page.getByRole('button', { name: 'Logout' }).click();
});