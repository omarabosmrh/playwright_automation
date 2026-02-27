import { expect, test, type Page } from '@playwright/test';

const baseUrl = process.env.HYUNDAI_BASE_URL ?? 'https://hyundaiksa.staging.paralleltech.solutions';
const dealerPath = process.env.HYUNDAI_DEALER_PATH ?? '/ar/mynaghi';
const modelSlug = process.env.HYUNDAI_MODEL_SLUG ?? 'santa-fe';
const hyundaiEmail = process.env.HYUNDAI_EMAIL;
const hyundaiPassword = process.env.HYUNDAI_PASSWORD;

const signInText = /Sign in with Hyundai Account|تسجيل الدخول باستخدام حساب هيونداي/i;
const emailLabel = /Email address|عنوان البريد الإلكتروني/i;
const passwordLabel = /Password|كلمة المرور/i;
const loginButtonText = /Log in|تسجيل الدخول/i;
const nextStepButtonText = /Next:|التالي:/i;
const paymentButtonText = /Payment|الدفع/i;

async function waitForStablePage(page: Page): Promise<void> {
  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle');
}

async function dismissCookieIfVisible(page: Page): Promise<void> {
  const closeCookie = page.getByRole('button', { name: /Close cookie consent popup/i });
  if (await closeCookie.isVisible().catch(() => false)) {
    await closeCookie.click();
  }
}

async function login(page: Page): Promise<void> {
  if (!hyundaiEmail || !hyundaiPassword) {
    throw new Error('Set HYUNDAI_EMAIL and HYUNDAI_PASSWORD before running Hyundai QC automation.');
  }

  await page.getByRole('button', { name: /Profile/i }).click();
  await page.getByText(signInText).click();
  await page.getByRole('textbox', { name: emailLabel }).fill(hyundaiEmail);
  await page.getByRole('textbox', { name: passwordLabel }).fill(hyundaiPassword);
  await page.getByRole('button', { name: loginButtonText }).click();
  await waitForStablePage(page);
}

async function openConfigurator(page: Page): Promise<Page> {
  const context = page.context();
  const orderNow = page.getByRole('button', { name: /Order now|اطلبه الآن/i }).first();
  await expect(orderNow).toBeVisible({ timeout: 20_000 });

  let activePage = page;
  for (let attempt = 0; attempt < 3; attempt++) {
    const maybeNewPage = context.waitForEvent('page', { timeout: 5_000 }).catch(() => null);
    await orderNow.click();
    const openedPage = await maybeNewPage;
    if (openedPage) {
      activePage = openedPage;
      await waitForStablePage(activePage);
    } else {
      await waitForStablePage(activePage);
    }

    if (/\/configurator\//i.test(activePage.url())) {
      return activePage;
    }
  }

  throw new Error('Could not reach Hyundai configurator after clicking "Order now".');
}

async function moveToPaymentStep(page: Page): Promise<void> {
  const paymentButton = page.getByRole('button', { name: paymentButtonText });
  const nextStep = page.getByRole('button', { name: nextStepButtonText }).first();

  for (let step = 0; step < 8; step++) {
    if (await paymentButton.isVisible().catch(() => false)) return;
    if (!(await nextStep.isVisible().catch(() => false))) break;
    await nextStep.click();
    await waitForStablePage(page);
  }

  const summaryTab = page.getByRole('link', { name: /Summary|ملخص/i });
  if (await summaryTab.isVisible().catch(() => false)) {
    await summaryTab.click();
    await waitForStablePage(page);
  }
}

test.describe('Hyundai QC automation', () => {
  test('login + configure + reach payment step', async ({ page }) => {
    await page.goto(`${baseUrl}/en/mynaghi`);
    await waitForStablePage(page);

    await dismissCookieIfVisible(page);
    await login(page);

    await page.goto(`${baseUrl}${dealerPath}/models/${modelSlug}`);
    await waitForStablePage(page);
    await expect(page).toHaveURL(new RegExp(`${dealerPath}/models/${modelSlug}`));

    const configuratorPage = await openConfigurator(page);
    await expect(configuratorPage).toHaveURL(/\/configurator\//i);

    await moveToPaymentStep(configuratorPage);

    const paymentButton = configuratorPage.getByRole('button', { name: paymentButtonText });
    await expect(paymentButton).toBeVisible({ timeout: 30_000 });
    await expect(configuratorPage.getByText(/Choose payment method|اختر طريقة الدفع/i)).toBeVisible();
  });
});
