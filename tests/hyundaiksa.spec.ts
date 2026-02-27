import path from 'path';
import { test, expect, type Page } from '@playwright/test';

test.use({ headless: false });

const BASE_URL = 'https://hyundaiksa.staging.paralleltech.solutions';
const DUMMY_IMAGE = path.join(__dirname, '..', 'fixtures', 'dummy-image.png');

async function goto(page: Page, path: string, options?: { waitUntil?: 'load' | 'domcontentloaded' | 'networkidle'; timeout?: number }) {
  const url = path.startsWith('http') ? path : `${BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
  return page.goto(url, {
    waitUntil: options?.waitUntil ?? 'domcontentloaded',
    timeout: options?.timeout ?? 30000,
  });
}

test('test', async ({ page }) => {
  await goto(page, '/ar/mynaghi');
  await page.getByRole('button', { name: 'Close cookie consent popup' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Close cookie consent popup' }).click();
  await page.getByRole('button', { name: 'Profile' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Profile' }).click();
  await page.getByText('تسجيل الدخول باستخدام حساب هيونداي').waitFor({ state: 'visible' });
  await page.getByText('تسجيل الدخول باستخدام حساب هيونداي').click();
  await page.getByRole('textbox', { name: 'عنوان البريد الإلكتروني' }).waitFor({ state: 'visible' });
  await page.getByRole('textbox', { name: 'عنوان البريد الإلكتروني' }).fill('oabosmrh@paralleltech.solutions');
  await page.getByRole('textbox', { name: 'كلمة المرور' }).waitFor({ state: 'visible' });
  await page.getByRole('textbox', { name: 'كلمة المرور' }).fill('Abcd!234');
  await page.getByRole('button', { name: 'تسجيل الدخول' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'تسجيل الدخول' }).click();
  
  await page.locator('.flex.items-center.justify-center.gap-1.max-h-\\[2\\.875rem\\].group.transparent').first().waitFor({ state: 'visible' });
  await page.locator('.flex.items-center.justify-center.gap-1.max-h-\\[2\\.875rem\\].group.transparent').first().click();
  await goto(page, '/ar/mynaghi/models/santa-fe', { waitUntil: 'networkidle', timeout: 60000 });
  await page.getByRole('button', { name: 'اطلبه الآن' }).first().waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'اطلبه الآن' }).first().click();
  await goto(page, '/ar/mynaghi/configurator/17?q=biiul1bPTd%2FWtqOqWaaiG6LmBC5ZdJjap1GLf8DPuYRG2PF1bOVgoCSADmpPgGFmiueZ8S6P5V69Lg7VJOxvOsLnZHtVZd5TSMxuiWu%2BwLM%3D', { waitUntil: 'networkidle', timeout: 60000 });
  await page.getByRole('button', { name: 'التالي: التصميم الخارجي' }).first().waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'التالي: التصميم الخارجي' }).first().click();
  
  await page.getByRole('button', { name: 'التالي: التصميم الداخلي' }).first().waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'التالي: التصميم الداخلي' }).first().click();

  const interiorOption = page.getByText('جلد أسود أحادي اللون', { exact: true });
  await interiorOption.waitFor({ state: 'visible' });
  await interiorOption.scrollIntoViewIfNeeded();
  await interiorOption.click();

await page.getByRole('button', { name: 'التالي: ملخص' }).first().waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'التالي: ملخص' }).first().click();

  //await goto(page, '/ar/mynaghi/configurator/17?q=biiul1bPTd%2FWtqOqWaaiG6LmBC5ZdJjap1GLf8DPuYRG2PF1bOVgoCSADmpPgGFmiueZ8S6P5V69Lg7VJOxvOl03USzSCR4tzopgT5tswbU%3D', { waitUntil: 'networkidle', timeout: 60000 });
  const payButton = page.getByRole('button', { name: 'الدفع' });
  await payButton.waitFor({ state: 'visible' });
  await payButton.click();
  await page.getByRole('button', { name: 'اختر طريقة الدفع' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'اختر طريقة الدفع' }).click();
  await page.getByText('الدفع الكامل').waitFor({ state: 'visible' });
  await page.getByText('الدفع الكامل').click();
  await page.getByText('اختر المدينة').waitFor({ state: 'visible' });
  await page.getByText('اختر المدينة').click();
  await page.getByRole('option', { name: 'أبها' }).waitFor({ state: 'visible' });
  await page.getByRole('option', { name: 'أبها' }).click();
  await page.getByText('اختر المعرض').waitFor({ state: 'visible' });
  await page.getByText('اختر المعرض').click();
  await page.getByText('طريق الملك فهد خميس أبهاطريق الملك فهد, خميس مشيط، أبها').waitFor({ state: 'visible' });
  await page.getByText('طريق الملك فهد خميس أبهاطريق الملك فهد, خميس مشيط، أبها').click();
  await page.getByText('التحويل البنكي').waitFor({ state: 'visible' });
  await page.getByText('التحويل البنكي').click();
  await page.getByRole('textbox').first().waitFor({ state: 'visible' });
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').first().fill('134435');
  const uploadDummyToAttachment = async (triggerLocator: ReturnType<typeof page.locator>) => {
    const uploadAndWait = async () => {
      try {
        const [fileChooser] = await Promise.all([
          page.waitForEvent('filechooser', { timeout: 3000 }),
          triggerLocator.click(),
        ]);
        await fileChooser.setFiles(DUMMY_IMAGE);
      } catch {
        await triggerLocator.click();
        await page.locator('input[type="file"]').first().setInputFiles(DUMMY_IMAGE);
      }
    };

    await Promise.all([
      page
        .waitForResponse(
          (res) =>
            ['POST', 'PUT', 'PATCH'].includes(res.request().method()) &&
            res.status() >= 200 &&
            res.status() < 300 &&
            res.request().resourceType() !== 'document',
          { timeout: 15000 }
        )
        .catch(() => page.waitForLoadState('networkidle')),
      uploadAndWait(),
    ]);
    await page.waitForLoadState('networkidle');
  };

  const svgUpload = page.locator('.flex.flex-col > svg').first();
  const dropZone = page.locator('div').filter({ hasText: /^اسحب وأفلت الملفات هنا او$/ }).getByRole('img');

  await svgUpload.waitFor({ state: 'visible' });
  await uploadDummyToAttachment(svgUpload);
  await svgUpload.waitFor({ state: 'visible' });
  await uploadDummyToAttachment(svgUpload);
  await svgUpload.waitFor({ state: 'visible' });
  await uploadDummyToAttachment(svgUpload);
  await svgUpload.waitFor({ state: 'visible' });
  await uploadDummyToAttachment(svgUpload);
  await dropZone.waitFor({ state: 'visible' });
  await uploadDummyToAttachment(dropZone);
  const submitButton = page.getByRole('button', { name: 'تقديم إثبات الدفع' });
  await submitButton.waitFor({ state: 'visible' });
  await Promise.all([
    Promise.race([
      page.waitForURL(/thank-you/, { timeout: 30000 }),
      page.waitForResponse(
        (res) =>
          ['POST', 'PUT', 'PATCH'].includes(res.request().method()) &&
          res.status() >= 200 &&
          res.status() < 300 &&
          res.request().resourceType() !== 'document',
        { timeout: 30000 }
      ),
    ]),
    submitButton.click(),
  ]);
  await page.waitForLoadState('networkidle');
});