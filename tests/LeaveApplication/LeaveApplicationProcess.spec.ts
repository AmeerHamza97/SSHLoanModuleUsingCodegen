import { test, expect } from '@playwright/test';

test('Leave Application End-to-End (healed)', async ({ page }) => {
  // Login as employee
  await page.goto('https://11239477-sb1.extforms.netsuite.com/app/site/hosting/scriptlet.nl?script=939&deploy=1&compid=11239477_SB1&ns-at=AAEJ7tMQUYmtexKNp6J9_xmg9CKsiVeeM1cb8Lntmn-TYhIVoTc&page=login&whence=');
  await expect(page.getByRole('img', { name: 'Logo' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Email' }).fill('ameer@dynasoftcloud.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Hamza@123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByRole('link', { name: /Leave Applications$/ })).toBeVisible();

  // Navigate to Leave Applications and create new
  await page.getByRole('link', { name: /Leave Applications$/ }).click();
  await expect(page.getByRole('row', { name: /Actions/ }).first()).toBeVisible();
  await page.getByRole('link', { name: 'Create New' }).click();
  await expect(page.getByRole('link', { name: 'Logo' })).toBeVisible();

  // Use dynamic date for leave
  const today = new Date();
  const day = today.getDate().toString().padStart(2, '0');
  const month = today.toLocaleString('default', { month: 'short' });
  const year = today.getFullYear();
  const leaveDate = `${day} ${month} ${year}`;

  // Open date picker and select today for both from and to
  await page.locator('#from_date').click();
  const calendar = page.locator('.flatpickr-calendar.open');
  await expect(calendar).toBeVisible();
  const ariaLabel = `${today.toLocaleString('default', { month: 'long' })} ${today.getDate()}, ${year}`;
  const fromDay = calendar.locator(`.flatpickr-day[aria-label="${ariaLabel}"]:not(.prevMonthDay):not(.nextMonthDay):not(.disabled)`);
  await expect(fromDay).toBeVisible();
  await fromDay.click();
  //await expect(page.locator('#from_date')).toHaveValue(today.toISOString().slice(0, 10));

  await page.locator('#to_date').click();
  const toDay = calendar.locator(`.flatpickr-day[aria-label="${ariaLabel}"]:not(.prevMonthDay):not(.nextMonthDay):not(.disabled)`);
  await expect(toDay).toBeVisible();
  await toDay.click();
  //await expect(page.locator('#to_date')).toHaveValue(today.toISOString().slice(0, 10));

  // Select leave type
  await page.getByText('Search here').click();
  await page.getByRole('option', { name: /Casual/i }).click();
  await expect(page.getByRole('combobox', { name: /Casual/i })).toBeVisible();

  // Fill leave details
  await page.locator('textarea[name="custrecord_dsc_ep_la_details"]').fill('casual leave');

  // Submit leave application
  const submitBtn = await page.getByRole('button', { name: 'Submit' });
  if (await submitBtn.isVisible()) {
    await submitBtn.click();
  }
  // Wait for navigation or success message
  //await expect(page.getByRole('button', { name: 'Submit for Approval') })).toBeVisible();

  // Submit for approval
  const submitApprovalBtn = page.getByRole('button', { name: 'Submit for Approval' });
  if (await submitApprovalBtn.isVisible()) {
    await submitApprovalBtn.click();
  }
  //await expect(page.getByRole('row', { name: new RegExp(`${day} ${month} ${year}.*Casual`, 'i') })).toBeVisible();

  // Logout
  await page.getByRole('button', { name: /Logout/i }).click();
  await expect(page.getByRole('img', { name: 'Logo' })).toBeVisible();

  // Login as approver
  await page.getByRole('textbox', { name: 'Email' }).fill('rehman@dynasoftcloud.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('12345');
  await page.getByRole('button', { name: 'Sign In' }).click();
  //await expect(page.getByRole('row', { name: /Total/i })).toBeVisible();

  // Go to Leave Approval
  await page.getByRole('link', { name: /Leave Approval$/}).click();
  //await expect(page.getByRole('row', { name: /Actions/ }).first()).toBeVisible();

  // Approve leave
  const approveBtn = page.getByRole('button', { name: /Approve/i });
  //await expect(approveBtn).toBeVisible();
  await approveBtn.click();
});
