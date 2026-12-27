
import { test, expect } from '@playwright/test';

test.use({
  storageState: 'playwright/.auth/user.json'
});

test('TC23 - Validate Zia casual leave balance', async ({ page }) => {
  test.setTimeout(120000);

  await page.goto(process.env.ZOHO_ZIA_URL);

  const chatbot = page.getByRole('textbox', { name: /Zia is here to assist/i });
  await expect(chatbot).toBeVisible();

  const balance = page.locator('#ziaDCnt').getByText(/\b12(?:\.0+)?\s*days?\b/i);
  const previousCount = await balance.count();

  await chatbot.fill('What is my current casual leave balance for leave code QCL?');
  await chatbot.press('Enter');

  await expect.poll(() => balance.count(), {
    timeout: 90000
  }).toBeGreaterThan(previousCount);

  console.log('QCL leave balance validated: 12 days');
});

