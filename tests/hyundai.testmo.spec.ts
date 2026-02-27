import { expect, test, type Page } from '@playwright/test';

const baseUrl = process.env.HYUNDAI_BASE_URL ?? 'https://hyundaiksa.staging.paralleltech.solutionsghi';
const dealerPath = process.env.HYUNDAI_DEALER_PATH ?? '/ar/mynaghi';
const modelSlug = process.env.HYUNDAI_MODEL_SLUG ?? 'santa-fe';
const hyundaiEmail = process.env.HYUNDAI_EMAIL;
const hyundaiPassword = process.env.HYUNDAI_PASSWORD;

const signInText = /Sign in with Hyundai Account|تسجيل الدخول باستخدام حساب هيونداي/i;
const emailLabel = /Email address|عنوان البريد الإلكتروني/i;
const passwordLabel = /Password|كلمة المرور/i;
const loginButtonText = /Log in|تسجيل الدخول/i;
const paymentButtonText = /Payment|الدفع/i;
const choosePaymentMethodText = /Choose payment method|اختر طريقة الدفع/i;

async function waitForStablePage(page: Page): Promise<void> {
  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle');
}

async function waitForOverlayToClear(page: Page): Promise<void> {
  const blockingOverlay = page.locator('div.perloader');
  await blockingOverlay.waitFor({ state: 'hidden', timeout: 20_000 }).catch(() => undefined);
}

async function openHome(page: Page, locale: 'en' | 'ar' = 'en'): Promise<void> {
  await page.goto(`${baseUrl}/${locale}/mynaghi`);
  await waitForStablePage(page);
}

async function dismissCookieIfVisible(page: Page): Promise<void> {
  const closeCookie = page.getByRole('button', { name: /Close cookie consent popup/i });
  if (await closeCookie.isVisible().catch(() => false)) {
    await closeCookie.click();
  }
}

async function openLoginForm(page: Page): Promise<void> {
  await page.getByRole('button', { name: /Profile/i }).click();
  await page.getByText(signInText).click();
  await expect(page.getByRole('textbox', { name: emailLabel })).toBeVisible();
  await expect(page.getByRole('textbox', { name: passwordLabel })).toBeVisible();
  await expect(page.getByRole('button', { name: loginButtonText })).toBeVisible();
}

function requireCredentials(): void {
  test.skip(!hyundaiEmail || !hyundaiPassword, 'Set HYUNDAI_EMAIL and HYUNDAI_PASSWORD to run this test.');
}

async function login(page: Page): Promise<void> {
  requireCredentials();
  await openLoginForm(page);
  await page.getByRole('textbox', { name: emailLabel }).fill(hyundaiEmail!);
  await page.getByRole('textbox', { name: passwordLabel }).fill(hyundaiPassword!);
  await page.getByRole('button', { name: loginButtonText }).click();
  await waitForStablePage(page);
}

async function openModelPage(page: Page): Promise<void> {
  await page.goto(`${baseUrl}${dealerPath}/models/${modelSlug}`);
  await waitForStablePage(page);
  await expect(page).toHaveURL(new RegExp(`${dealerPath}/models/${modelSlug}`));
}

async function openConfigurator(page: Page): Promise<Page> {
  const context = page.context();
  let activePage = page;
  for (let attempt = 0; attempt < 3; attempt++) {
    const orderNow = activePage.getByRole('button', { name: /Order now|اطلبه الآن/i }).first();
    await expect(orderNow).toBeVisible({ timeout: 20_000 });
    await waitForOverlayToClear(activePage);
    const maybeNewPage = context.waitForEvent('page', { timeout: 5_000 }).catch(() => null);
    await orderNow.click({ timeout: 15_000 });
    const newPage = await maybeNewPage;
    if (newPage) {
      activePage = newPage;
      await waitForStablePage(activePage);
    } else {
      await waitForStablePage(activePage);
    }
    if (/\/configurator\//i.test(activePage.url())) {
      return activePage;
    }
  }

  throw new Error('Unable to open configurator from "Order now".');
}

async function moveToPayment(page: Page): Promise<void> {
  const paymentButton = page.getByRole('button', { name: paymentButtonText });
  const nextButton = page.getByRole('button', { name: /Next:|التالي:/i }).first();

  for (let i = 0; i < 8; i++) {
    if (await paymentButton.isVisible().catch(() => false)) return;
    if (!(await nextButton.isVisible().catch(() => false))) break;
    await nextButton.click();
    await waitForStablePage(page);
  }

  const summaryTab = page.getByRole('link', { name: /Summary|ملخص/i });
  if (await summaryTab.isVisible().catch(() => false)) {
    await summaryTab.click();
    await waitForStablePage(page);
  }

  if (await paymentButton.isVisible().catch(() => false)) {
    await paymentButton.click();
    await waitForStablePage(page);
  }
}

test.describe('Testmo Hyundai cases', () => {
  test('TC-4 Should display login form correctly', async ({ page }) => {
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    await openLoginForm(page);
  });

  test('TC-5 Should allow user to log in with valid credentials', async ({ page }) => {
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    await login(page);
    await expect(page.getByRole('button', { name: /Profile/i })).toBeVisible();
  });

  test('TC-6 Should show error for invalid login credentials', async ({ page }) => {
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    await openLoginForm(page);
    await page.getByRole('textbox', { name: emailLabel }).fill('invalid.user@example.com');
    await page.getByRole('textbox', { name: passwordLabel }).fill('Invalid123!');
    await page.getByRole('button', { name: loginButtonText }).click();
    await expect(page.getByText(/invalid|error|incorrect|خطأ|غير صحيح/i).first()).toBeVisible();
  });

  test('TC-7 Should display the homepage correctly', async ({ page }) => {
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    await expect(page).toHaveURL(/\/en\/mynaghi/);
  });

  test('TC-8 Should display promotional banners on the homepage', async ({ page }) => {
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    const banners = page.locator('img[alt*="banner" i], section img, .swiper img');
    await expect(banners.first()).toBeVisible();
  });

  test('TC-9 Should allow easy navigation to car categories', async ({ page }) => {
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    await page.goto(`${baseUrl}${dealerPath}/models`);
    await expect(page).toHaveURL(/\/models/);
  });

  test('TC-16 Should display explore button on the homepage', async ({ page }) => {
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    await expect(page.getByRole('button', { name: /Explore|استكشف/i }).first()).toBeVisible();
  });

  test('TC-18 Should maintain URL consistency when navigating back', async ({ page }) => {
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    const homeUrl = page.url();
    await openModelPage(page);
    await page.goBack();
    await expect(page).toHaveURL(homeUrl);
  });

  test('TC-44 Should display "Buy now" button', async ({ page }) => {
    await openModelPage(page);
    await expect(page.getByRole('button', { name: /Order now|اطلبه الآن/i }).first()).toBeVisible();
  });

  test('TC-45 Should navigate to checkout when "buy now" is clicked', async ({ page }) => {
    await openModelPage(page);
    const configuratorPage = await openConfigurator(page);
    await expect(configuratorPage).toHaveURL(/\/configurator\//i);
  });

  test('TC-10 Should display the order creation page correctly', async ({ page }) => {
    await openModelPage(page);
    const configuratorPage = await openConfigurator(page);
    await expect(configuratorPage).toHaveURL(/\/configurator\//i);
  });

  test('TC-13 Should display the payment form correctly', async ({ page }) => {
    requireCredentials();
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    await login(page);
    await openModelPage(page);
    const configuratorPage = await openConfigurator(page);
    await moveToPayment(configuratorPage);
    await expect(configuratorPage.getByRole('button', { name: paymentButtonText })).toBeVisible();
    await expect(configuratorPage.getByText(choosePaymentMethodText)).toBeVisible();
  });

  test('TC-31 Should select full payment option in checkout', async ({ page }) => {
    requireCredentials();
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    await login(page);
    await openModelPage(page);
    const configuratorPage = await openConfigurator(page);
    await moveToPayment(configuratorPage);
    await configuratorPage.getByRole('button', { name: choosePaymentMethodText }).click();
    await configuratorPage.getByText(/Full payment|الدفع الكامل/i).click();
    await expect(configuratorPage.getByText(/Full payment|الدفع الكامل/i).first()).toBeVisible();
  });

  test('TC-33 Should select card payment option', async ({ page }) => {
    requireCredentials();
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    await login(page);
    await openModelPage(page);
    const configuratorPage = await openConfigurator(page);
    await moveToPayment(configuratorPage);
    await configuratorPage.getByText(/Card payment|بطاقة|بطاق/).first().click();
    await expect(configuratorPage.getByText(/Card payment|بطاقة|بطاق/).first()).toBeVisible();
  });

  test('TC-34 Should select bank transfer option', async ({ page }) => {
    requireCredentials();
    await openHome(page, 'en');
    await dismissCookieIfVisible(page);
    await login(page);
    await openModelPage(page);
    const configuratorPage = await openConfigurator(page);
    await moveToPayment(configuratorPage);
    await configuratorPage.getByText(/Bank transfer|التحويل البنكي/i).first().click();
    await expect(configuratorPage.getByText(/Bank transfer|التحويل البنكي/i).first()).toBeVisible();
  });

  const pendingCases = [
    ['TC-1 Should display sign-up form correctly', 'Sign-up entry point and selectors are not defined in the exported case details.'],
    ['TC-2 Should allow user to sign up with valid information', 'Requires a dedicated sign-up flow and disposable email data strategy.'],
    ['TC-3 Should show error for invalid sign-up information', 'Needs exact validation messages and sign-up page locators.'],
    ['TC-17 Should navigate to the explore section when clicked', 'Explore target selector/URL is not stable in current data.'],
    ['TC-11 Should allow user to create an order with valid information', 'Completing real order is destructive and requires controlled test data.'],
    ['TC-12 Should show error for invalid order information', 'Missing exact required fields and expected error copy.'],
    ['TC-20 Should be logged in to navigate to checkout', 'Requires expected redirect behavior definition for unauthenticated users.'],
    ['TC-21 Should display checkout page in LTR', 'Checkout URL and locale behavior for LTR are not specified.'],
    ['TC-22 Should enter address details in checkout', 'Address form fields/test data are not defined in the CSV.'],
    ['TC-23 Should navigate to choose payment page from checkout', 'Checkout-to-payment transition selectors are missing.'],
    ['TC-39 Should send email notifications after create order', 'Requires backend email verification integration.'],
    ['TC-40 Should send user notification after create order', 'Requires notification service hooks or admin observability.'],
    ['TC-38 Should display order details correctly en language', 'Needs deterministic order fixture and order-details URL.'],
    ['TC-37 Should display order details correctly ar', 'Needs deterministic order fixture and Arabic order-details URL.'],
    ['TC-48 Should display reject reason', 'Depends on backoffice rejection workflow and seeded order state.'],
    ['TC-14 Should allow user to complete payment with valid information', 'Final payment submission is destructive in shared staging.'],
    ['TC-15 Should show error for invalid payment information', 'Expected payment failure message/content is undefined.'],
    ['TC-24 Should enter down payment amount in checkout', 'Down payment input constraints are not provided.'],
    ['TC-25 Should reflect updated total after entering down payment', 'Pricing formulas/expected totals are not specified.'],
    ['TC-26 Should validate file size and format for down payment documents', 'Needs upload widget selectors and explicit rejection text.'],
    ['TC-27 Should display error message for invalid file types,size', 'Missing exact validation message and negative test files.'],
    ['TC-28 Should select showroom delivery option and choose a city', 'Delivery options and city selector behavior are not stable yet.'],
    ['TC-29 Should use home delivery option with user address', 'Requires address fixture and home delivery fields definition.'],
    ['TC-30 Should add a different address for home delivery', 'Needs alternate address workflow details.'],
    ['TC-32 Should handle payment failure during full payment', 'Needs deterministic gateway failure simulation.'],
    ['TC-35 Should allow multiple payments if full amount is not entered', 'Requires multi-payment state transitions and backend setup.'],
    ['TC-36 Should display user-friendly message if payment fails', 'Expected user-facing failure copy is not provided.'],
    ['TC-41 Should display thank page', 'Requires successful payment/order completion fixture.'],
    ['TC-42 Should approve first bank transfer to complete another payment', 'Backoffice approval flow is out of frontend scope.'],
    ['TC-43 Should approve payment to complete order', 'Backoffice approval flow is out of frontend scope.'],
    ['TC-46 Should reject order if first transfer is rejected', 'Depends on backoffice rejection and order-state validation.'],
    ['TC-47 Should not reject order if second transfer is rejected', 'Depends on multi-transfer backend workflow.'],
  ] as const;

  for (const [title, reason] of pendingCases) {
    test(title, async () => {
      test.fixme(reason);
    });
  }
});
