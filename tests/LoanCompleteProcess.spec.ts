import { test, expect } from '@playwright/test';

test('Loan Complete Process', async ({ page }) => {
  // LOGIN
  await page.goto('https://11239477-sb1.extforms.netsuite.com/app/site/hosting/scriptlet.nl?script=939&deploy=1&compid=11239477_SB1&ns-at=AAEJ7tMQUYmtexKNp6J9_xmg9CKsiVeeM1cb8Lntmn-TYhIVoTc&page=login&whence=');
  await expect(page.getByRole('img', { name: 'Logo' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Email' }).fill('ameer@dynasoftcloud.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Hamza@123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  // Wait for dashboard to load
  // The sidebar link includes icons and spaces, so match 'Dashboard' at the end, ignoring icons
  await expect(page.getByRole('link', { name: /Dashboard\s*$/ })).toBeVisible();

  // NAVIGATE TO LOAN REQUEST
  await page.getByRole('link', { name: /Loan Request$/ }).click();
  // Scope to #list-table to avoid strict mode violation
  await expect(page.locator('#list-table').getByRole('row', { name: /Actions/ })).toBeVisible();
  await page.getByRole('link', { name: 'Create New' }).click();
  //await expect(page.getByRole('link', { name: 'Logo' })).toBeVisible();

  // LOAN TYPE
  // Select 'Car Loan' using selectOption for hidden <option>
  await page.getByRole('combobox').selectOption({ label: 'Car Loan' });

  // LOAN DETAILS
  await page.locator('input[name="custrecord_dsc_ep_el_total_loan"]').fill('3000');
  await page.locator('input[name="custrecord_dsc_ep_el_total_installment"]').fill('2');

  // DYNAMIC DATE PICKER
  const today = new Date();
  const day = today.getDate().toString();
  await page.locator('[data-td-target="#from_date"]').click();
  // Wait for calendar to appear
  await page.waitForSelector('.flatpickr-calendar, .datepicker, .datetimepicker, [role="grid"]', { state: 'visible', timeout: 10000 });
  // Try robust day selection
  const dayCell = page.locator('.flatpickr-day:not(.prevMonthDay):not(.nextMonthDay), td.day:not(.old):not(.new), [role="gridcell"]').filter({ hasText: day });
  await expect(dayCell).toBeVisible();
  await dayCell.first().click();

  // REASON
  await page.locator('textarea[name="custrecord_dsc_ep_el_loan_reason"]').fill('Please Approve my loan');

  // SUBMIT
  await page.getByRole('button', { name: /Submit$/ }).click();
  await expect(page.getByRole('button', { name: /Submit for Approval/ })).toBeVisible();

  // CHANGE INSTALLMENTS & RESUBMIT
  await page.locator('input[name="custrecord_dsc_ep_el_total_installment"]').fill('3');
  await page.getByRole('button', { name: /Submit$/ }).click();
});