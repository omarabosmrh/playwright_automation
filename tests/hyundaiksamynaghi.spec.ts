import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Navigate to the initial page with a timeout of 30 seconds
  await page.goto('https://hyundaiksa.staging.paralleltech.solutions/en/mynaghi', { timeout: 30000 });
  
  await page.getByRole('button', { name: 'Close cookie consent popup' }).click();
  await page.getByRole('button', { name: 'Profile' }).click();
  
  // Log in actions
  await page.getByText('Created with Fabric.js 3.6.3Sign in with Hyundai Account').click();
  await page.getByRole('textbox', { name: 'Email address' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill('oabosmrh@paralleltech.solutions');
  
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Abcd!234');
  
  await page.getByRole('button', { name: 'Log in' }).click();
  
  await page.locator('.flex.items-center.justify-center.gap-1.max-h-\\[2\\.875rem\\].group.transparent').first().click();
  
  // Navigate to Santa Fe page with a timeout
  await page.goto('https://hyundaiksa.staging.paralleltech.solutions/ar/mynaghi/models/santa-fe', { timeout: 30000 });
  await page.getByRole('button', { name: 'اطلبه الآن' }).first().click();
  
  // Configure the vehicle with a timeout
  await page.goto('https://hyundaiksa.staging.paralleltech.solutions/ar/mynaghi/configurator/17?q=biiul1bPTd%2FWtqOqWaaiG6LmBC5ZdJjap1GLf8DPuYRG2PF1bOVgoCSADmpPgGFmiueZ8S6P5V69Lg7VJOxvOsLnZHtVZd5TSMxuiWu%2BwLM%3D', { timeout: 30000 });
  
  // Click through configuration options with proper waits
  for (let i = 0; i < 4; i++) {
    await page.getByRole('button', { name: 'التالي: التصميم الخارجي' }).click();
  }
  
  await page.goto('https://hyundaiksa.staging.paralleltech.solutions/ar/mynaghi/configurator/17?q=biiul1bPTd%2FWtqOqWaaiG6LmBC5ZdJjap1GLf8DPuYRG2PF1bOVgoCSADmpPgGFmiueZ8S6P5V69Lg7VJOxvOl03USzSCR4tzopgT5tswbU%3D', { timeout: 30000 });

  // Redirect to login page and log in before navigating to الدفع
  const configuratorUrl = page.url();
  await page.goto('https://hyundaiksa.staging.paralleltech.solutions/ar/mynaghi', { timeout: 30000 });
  const closeCookie = page.getByRole('button', { name: 'Close cookie consent popup' });
  if (await closeCookie.isVisible()) {
    await closeCookie.click();
  }
  await page.getByRole('button', { name: 'Profile' }).click();
  await page.getByText('Created with Fabric.js 3.6.3Sign in with Hyundai Account').click();
  await page.getByRole('textbox', { name: 'Email address' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill('oabosmrh@paralleltech.solutions');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Abcd!234');
  await page.getByRole('button', { name: 'Log in' }).click();
  // Return to configurator and then go to الدفع
  await page.goto(configuratorUrl, { timeout: 30000 });

  await page.getByRole('button', { name: 'الدفع' }).click();
  //
  
  await page.getByRole('button', { name: 'اختر طريقة الدفع' }).click();
  await page.getByText('الدفع الكامل').click();
  
  await page.getByText('اختر المدينة').click();
  await page.getByRole('option', { name: 'أبها' }).click();
  await page.getByText('اختر المعرض').click();
  await page.getByText('طريق الملك فهد خميس أبهاطريق الملك فهد, خميس مشيط، أبها').click();
  await page.getByText('التحويل البنكي').click();
  
  await page.getByRole('textbox').click();
  await page.getByRole('textbox').fill('134435');
  
  for (let i = 0; i < 5; i++) {
    await page.locator('.flex.flex-col > svg').first().click();
    await page.locator('body').setInputFiles('Hyundai_Motor_Company_logo.png');
  }
  
  await page.locator('div').filter({ hasText: /^اسحب وأفلت الملفات هنا او$/ }).getByRole('img').click();
  await page.getByRole('button', { name: 'تقديم إثبات الدفع' }).click();
  
  // Final navigation with a timeout
  await page.goto('https://hyundaiksa.staging.paralleltech.solutions/ar/mynaghi/thank-you?order_id=_Tn3ixM7zfm8ltLHXsPm_YIqinZtIFJvIizfA8TjSIc', { timeout: 30000 });
});