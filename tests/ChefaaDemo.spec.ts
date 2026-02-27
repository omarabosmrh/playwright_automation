import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://chefaa.com/eg-ar');
  await page.pause();  
  await page.getByRole('link', { name: 'user-icon تسجيل الدخول' }).click();
  await page.getByRole('spinbutton', { name: 'رقم الهاتف' }).click();
  await page.getByRole('spinbutton', { name: 'رقم الهاتف' }).fill('01009234250');
  await page.getByRole('button', { name: 'التسجيل من خلال رقم الهاتف' }).click();
  await page.getByRole('textbox', { name: 'كلمة المرور' }).click();
  await page.getByRole('textbox', { name: 'كلمة المرور' }).fill('12345678');
  await page.getByRole('button', { name: 'تسجيل دخول' }).click();

   await page.locator('.add-to-cart').first().click();
  // await page.getByRole('link', { name: 'السلة' }).click();
  // await page.getByRole('img', { name: 'remove icon' }).nth(2).click();
  // await page.getByRole('link', { name: 'chefaa-logo' }).click();
  // await page.getByRole('button', { name: 'مرحبا, عمر حسابي ' }).click();
  // await page.getByLabel('مرحبا, عمر حسابي').getByText('تسجيل الخروج').click();
await page.close();
});





// ----------------------------------------------Terminal-------------------------------------------------------------------------------
//npx playwright show-trace ./trace2.zip             --run trace file
//npx playwright test ./tests/first.spec.ts          --headed --project chromium   run on specific browser
//npx playwright show-report                         --show report
//npx playwright test --debug                       -- debug
//npx playwright tests                               -- run all tests
//npx playwright first                                 -- run specific test
//sudo chown -R omar /Users/omar/Documents/playwright_automation                --to give permissions to create test scripts
//npx playwright codegen                                                        -- to run codegen to create scripts
//await page.pause();                                                           -- to pause and debug step by step exe with playwright inspector 