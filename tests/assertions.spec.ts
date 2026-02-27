import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';

test('test', async ({ page }) => {
  
    await page.goto('https://www.chefaa.com');
//using name
    await page.getByRole('link', { name: 'user-icon تسجيل الدخول' }).click();

//using any object property  (  id,      )
  await page.click('id=phone')
  await page.locator('id=phone').fill('01009234250');
  //await page.locator('[id="phone"]').fill('01091960860');
await page.pause();


//using css selector

await page.locator('#').click()

//using xpath
await page.locator('xpath=').click()
await page.locator('').fill('')



//using text OR has text

await page.locator('text=rgrggr').click()
await page.locator('input:has-text("gfgg")').click()




/*
    
//using by role
await page.getByRole('link', { name: 'user-icon تسجيل الدخول' }).click();
  await page.getByRole('spinbutton', { name: 'رقم الهاتف' }).click();
  await page.getByRole('spinbutton', { name: 'رقم الهاتف' }).fill('01009234250');
  await page.getByRole('button', { name: 'التسجيل من خلال رقم الهاتف' }).click();
  await page.getByRole('textbox', { name: 'كلمة المرور' }).fill('12345678');
  await page.getByRole('button', { name: 'تسجيل دخول' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: 'مرحبا, عمر حسابي ' }).click();
  await page.getByLabel('مرحبا, عمر حسابي').getByText('تسجيل الخروج').click();
*/



  });

//test .only for run only this test 
  test.only('test Assertions', async ({ page }) => {

/*
-visible/ Hidden
-Enabled / Disabled
-Text matches/not matches value
-Elements attributes
-URL
-Title
-page matches screenshot

-Soft Assertions "without stop test"


*/

//await page.Close();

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