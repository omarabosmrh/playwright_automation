import path from 'path';
import { test, expect, ENV } from '../fixtures/hyundaiFixtures';
import { PaymentPage } from '../pages/PaymentPage';

/**
 * Full end-to-end smoke flow:
 *  Login → Model page → Configurator → Payment step → Choose method
 *
 * This is a non-destructive test — it does NOT submit the final payment.
 */
test.describe('E2E Smoke — Full Order Flow', () => {
    test('login + configure + reach payment step', async ({ homePage, loginPage, modelPage, page }) => {
        test.skip(!ENV.email || !ENV.password, 'Set HYUNDAI_EMAIL and HYUNDAI_PASSWORD to run.');

        // 1. Land on homepage and dismiss cookie
        await homePage.goto('en');
        await homePage.dismissCookieBannerIfVisible();

        // 2. Login
        await homePage.openLoginModal();
        await loginPage.login(ENV.email, ENV.password);

        // 3. Navigate to model and open configurator
        await modelPage.goto(ENV.modelSlug);
        const configuratorPage = await modelPage.openConfigurator();
        await configuratorPage.assertOnConfigurator();

        // 4. Advance through wizard steps to payment
        await configuratorPage.advanceToPaymentStep();
        await configuratorPage.assertPaymentButtonVisible();

        // 5. Verify payment method panel is shown
        const paymentPage = new PaymentPage(page, ENV.dummyImage);
        await paymentPage.assertPaymentMethodPanelVisible();
    });

    /**
     * Destructive / full bank-transfer flow — only safe to run with controlled
     * staging credentials and a dedicated order slot.
     * Skipped by default; enable by setting HYUNDAI_RUN_DESTRUCTIVE=true.
     */
    test('full bank-transfer order submission (destructive)', async ({
        homePage,
        loginPage,
        modelPage,
        page,
    }) => {
        const runDestructive = process.env.HYUNDAI_RUN_DESTRUCTIVE === 'true';
        test.skip(
            !runDestructive || !ENV.email || !ENV.password,
            'Set HYUNDAI_RUN_DESTRUCTIVE=true, HYUNDAI_EMAIL, and HYUNDAI_PASSWORD to run.',
        );

        await homePage.goto('ar');
        await homePage.dismissCookieBannerIfVisible();
        await homePage.openLoginModal();
        await loginPage.login(ENV.email, ENV.password);

        await modelPage.goto(ENV.modelSlug);
        const configuratorPage = await modelPage.openConfigurator();
        await configuratorPage.advanceToPaymentStep();
        await configuratorPage.clickPayment();

        const paymentPage = new PaymentPage(page, ENV.dummyImage);
        await paymentPage.selectPaymentMethod('full');
        await paymentPage.selectCity('أبها');
        await paymentPage.selectShowroom('طريق الملك فهد خميس أبهاطريق الملك فهد, خميس مشيط، أبها');
        await paymentPage.bankTransferOption.click();
        await paymentPage.fillBankTransferReference('134435');
        await paymentPage.uploadPaymentProofDocuments(4);
        await paymentPage.submitPaymentProof();

        await expect(page).toHaveURL(/thank-you/);
    });
});
