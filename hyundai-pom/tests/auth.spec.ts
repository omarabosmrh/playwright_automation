import { test, expect, ENV } from '../fixtures/hyundaiFixtures';

test.describe('Authentication', () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.goto('en');
        await homePage.dismissCookieBannerIfVisible();
    });

    // TC-4 ───────────────────────────────────────────────────────────────────
    test('TC-4 Should display login form correctly', async ({ homePage, loginPage }) => {
        await homePage.openLoginModal();
        await loginPage.assertLoginFormVisible();
    });

    // TC-5 ───────────────────────────────────────────────────────────────────
    test('TC-5 Should allow user to log in with valid credentials', async ({
        homePage,
        loginPage,
        page,
    }) => {
        test.skip(!ENV.email || !ENV.password, 'Set HYUNDAI_EMAIL and HYUNDAI_PASSWORD to run.');

        await homePage.openLoginModal();
        await loginPage.login(ENV.email, ENV.password);
        await expect(page.getByRole('button', { name: /Profile/i })).toBeVisible();
    });

    // TC-6 ───────────────────────────────────────────────────────────────────
    test('TC-6 Should show error for invalid login credentials', async ({ homePage, loginPage }) => {
        await homePage.openLoginModal();
        await loginPage.loginWithInvalidCredentials();
        await loginPage.assertLoginErrorVisible();
    });
});
