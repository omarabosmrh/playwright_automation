import { test, expect } from '@playwright/test';
import { isContext } from 'vm';

let context 
let page
test.beforeAll(async({browser})=>{
context= await browser.newContext()
await context.tracing.start({ screenshots: true, snapshots: true });
page= await context.newPage()

})

test.afterAll(async()=>{

await context.tracing.stop({ path: 'trace2.zip' });




})


//test('test', async ({ page }) => {
  
test('test', async ({  }) => {
await page.goto('https://www.chefaa.com');
//for debugging 
await page.pause();
  await page.getByRole('link', { name: 'user-icon تسجيل الدخول' }).click();
  await page.getByRole('spinbutton', { name: 'رقم الهاتف' }).click();
  await page.getByRole('spinbutton', { name: 'رقم الهاتف' }).fill('01009234250');
  await page.getByRole('button', { name: 'التسجيل من خلال رقم الهاتف' }).click();
  await page.getByRole('textbox', { name: 'كلمة المرور' }).fill('12345678');
  await page.getByRole('button', { name: 'تسجيل دخول' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: 'مرحبا, عمر حسابي ' }).click();
  await page.getByLabel('مرحبا, عمر حسابي').getByText('تسجيل الخروج').click();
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