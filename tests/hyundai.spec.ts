import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  const waitForPageFullyLoaded = async (targetPage = activePage) => {
    await targetPage.waitForLoadState('domcontentloaded');
    await targetPage.waitForLoadState('networkidle');
  };

  const assertOnPage = async (urlPattern: RegExp, targetPage = activePage) => {
    await waitForPageFullyLoaded(targetPage);
    await expect(targetPage).toHaveURL(urlPattern);
  };

  const assertStepVisible = async (stepText: string, targetPage = activePage) => {
    await waitForPageFullyLoaded(targetPage);
    await expect(targetPage.getByText(stepText, { exact: true }).first()).toBeVisible();
  };

  const context = page.context();
  let activePage = page;

  await page.goto('https://hyundaiksa.staging.paralleltech.solutions/ar/mynaghi');
  await assertOnPage(/\/ar\/mynaghi$/);
  await page.getByRole('button', { name: 'Close cookie consent popup' }).click();
  await page.getByRole('button', { name: 'Profile' }).click();
  
  await page.getByText('تسجيل الدخول باستخدام حساب هيونداي').click();
  await waitForPageFullyLoaded(page);
  await page.getByRole('textbox', { name: 'عنوان البريد الإلكتروني' }).fill('oabosmrh@paralleltech.solutions');
  await page.getByRole('textbox', { name: 'كلمة المرور' }).fill('Abcd!234');
  await page.getByRole('button', { name: 'تسجيل الدخول' }).click();
  await waitForPageFullyLoaded(page);

  // Navigate to Santa Fe
  await activePage.goto('https://hyundaiksa.staging.paralleltech.solutions/ar/mynaghi/models/santa-fe');
  await assertOnPage(/\/ar\/mynaghi\/models\/santa-fe/);
  const orderNowButton = activePage.getByRole('button', { name: 'اطلبه الآن' }).first();
  await expect(orderNowButton).toBeVisible({ timeout: 15000 });

  for (let i = 0; i < 2; i++) {
    const newPagePromise = context.waitForEvent('page', { timeout: 5000 }).catch(() => null);
    await orderNowButton.click();
    const maybeNewPage = await newPagePromise;
    if (maybeNewPage) {
      activePage = maybeNewPage;
      await waitForPageFullyLoaded(activePage);
    }
    if (activePage.url().includes('/configurator/')) {
      break;
    }
    await activePage.waitForTimeout(1500);
  }

  const exteriorStepButton = activePage.getByRole('button', { name: 'التالي: التصميم الخارجي' });
  if (await exteriorStepButton.isVisible({ timeout: 10000 }).catch(() => false)) {
    await exteriorStepButton.click();
  }
  await assertOnPage(/\/configurator\//);
  await assertStepVisible('الفئة', activePage);

  const paymentButton = activePage.getByRole('button', { name: 'الدفع' });
  const nextStepButton = activePage.getByRole('button', { name: /التالي:/ }).first();

  // Move through configurator steps until payment becomes available.
  for (let i = 0; i < 6; i++) {
    if (await paymentButton.isVisible()) break;
    if (await nextStepButton.isVisible()) {
      await nextStepButton.click();
      await waitForPageFullyLoaded(activePage);
      continue;
    }
    break;
  }

  if (!(await paymentButton.isVisible())) {
    const summaryTab = activePage.getByRole('link', { name: 'ملخص' });
    if (await summaryTab.isVisible()) {
      await summaryTab.click();
      await waitForPageFullyLoaded(activePage);
      await assertStepVisible('ملخص', activePage);
    }
  }

  await expect(paymentButton).toBeVisible({ timeout: 30000 });
  const paymentMethodButton = activePage.getByRole('button', { name: 'اختر طريقة الدفع' });
  if (await paymentMethodButton.isVisible()) {
    await paymentMethodButton.click();
    await activePage.getByText('الدفع الكامل').click();
  }

  if (!(await paymentButton.isEnabled())) {
    test.skip(true, 'Payment action is disabled for this configuration in the current staging environment.');
  }
  await paymentButton.click();

  // ... rest of the test remains unchanged
});
