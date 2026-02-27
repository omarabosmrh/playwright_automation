import { test, ENV } from '../fixtures/hyundaiFixtures';

test.describe('Configurator', () => {
    // TC-44 ──────────────────────────────────────────────────────────────────
    test('TC-44 Should display "Order now" button on the model page', async ({ modelPage }) => {
        await modelPage.goto(ENV.modelSlug);
        await modelPage.assertOrderNowButtonVisible();
    });

    // TC-45 ──────────────────────────────────────────────────────────────────
    test('TC-45 Should navigate to configurator when "Order now" is clicked', async ({
        modelPage,
    }) => {
        await modelPage.goto(ENV.modelSlug);
        const configuratorPage = await modelPage.openConfigurator();
        await configuratorPage.assertOnConfigurator();
    });

    // TC-10 ──────────────────────────────────────────────────────────────────
    test('TC-10 Should display the order creation page correctly', async ({ modelPage }) => {
        await modelPage.goto(ENV.modelSlug);
        const configuratorPage = await modelPage.openConfigurator();
        await configuratorPage.assertOnConfigurator();
        await configuratorPage.assertCategoryStepVisible();
    });
});
