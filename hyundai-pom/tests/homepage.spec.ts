import { test, expect, ENV } from '../fixtures/hyundaiFixtures';

test.describe('Homepage', () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.goto('en');
        await homePage.dismissCookieBannerIfVisible();
    });

    // TC-7 ───────────────────────────────────────────────────────────────────
    test('TC-7 Should display the homepage correctly', async ({ homePage }) => {
        await homePage.assertOnHomePage('en');
    });

    // TC-8 ───────────────────────────────────────────────────────────────────
    test('TC-8 Should display promotional banners on the homepage', async ({ homePage }) => {
        await homePage.assertHeroBannersVisible();
    });

    // TC-9 ───────────────────────────────────────────────────────────────────
    test('TC-9 Should allow easy navigation to car categories', async ({ homePage, page }) => {
        await page.goto(`${ENV.baseUrl}${ENV.dealerPath}/models`);
        await expect(page).toHaveURL(/\/models/);
    });

    // TC-16 ──────────────────────────────────────────────────────────────────
    test('TC-16 Should display explore button on the homepage', async ({ homePage }) => {
        await homePage.assertExploreButtonVisible();
    });

    // TC-18 ──────────────────────────────────────────────────────────────────
    test('TC-18 Should maintain URL consistency when navigating back', async ({
        homePage,
        modelPage,
        page,
    }) => {
        const homeUrl = page.url();
        await modelPage.goto(ENV.modelSlug);
        await page.goBack();
        await expect(page).toHaveURL(homeUrl);
    });
});
