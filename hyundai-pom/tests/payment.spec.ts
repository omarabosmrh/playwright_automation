import { test, expect, ENV } from '../fixtures/hyundaiFixtures';

/**
 * Helper: Log in and reach the configurator payment step.
 * Shared setup for all payment-related test cases.
 */
async function loginAndReachPayment({
    homePage,
    loginPage,
    modelPage,
}: {
    homePage: import('../pages/HomePage').HomePage;
    loginPage: import('../pages/LoginPage').LoginPage;
    modelPage: import('../pages/ModelPage').ModelPage;
}) {
    test.skip(!ENV.email || !ENV.password, 'Set HYUNDAI_EMAIL and HYUNDAI_PASSWORD to run.');

    await homePage.goto('en');
    await homePage.dismissCookieBannerIfVisible();
    await homePage.openLoginModal();
    await loginPage.login(ENV.email, ENV.password);

    await modelPage.goto(ENV.modelSlug);
    const configuratorPage = await modelPage.openConfigurator();
    await configuratorPage.advanceToPaymentStep();
    await configuratorPage.clickPayment();

    return configuratorPage;
}

test.describe('Payment', () => {
    // TC-13 ──────────────────────────────────────────────────────────────────
    test('TC-13 Should display the payment form correctly', async ({
        homePage,
        loginPage,
        modelPage,
        page,
    }) => {
        const configuratorPage = await loginAndReachPayment({ homePage, loginPage, modelPage });

        const paymentPage = new (await import('../pages/PaymentPage')).PaymentPage(page);
        await configuratorPage.assertPaymentButtonVisible();
        await paymentPage.assertPaymentMethodPanelVisible();
    });

    // TC-31 ──────────────────────────────────────────────────────────────────
    test('TC-31 Should select full payment option in checkout', async ({
        homePage,
        loginPage,
        modelPage,
        page,
    }) => {
        const configuratorPage = await loginAndReachPayment({ homePage, loginPage, modelPage });

        const paymentPage = new (await import('../pages/PaymentPage')).PaymentPage(page);
        await paymentPage.selectPaymentMethod('full');
        await paymentPage.assertFullPaymentOptionVisible();
    });

    // TC-33 ──────────────────────────────────────────────────────────────────
    test('TC-33 Should select card payment option', async ({
        homePage,
        loginPage,
        modelPage,
        page,
    }) => {
        const configuratorPage = await loginAndReachPayment({ homePage, loginPage, modelPage });

        const paymentPage = new (await import('../pages/PaymentPage')).PaymentPage(page);
        await paymentPage.cardPaymentOption.click();
        await paymentPage.assertCardPaymentOptionVisible();
    });

    // TC-34 ──────────────────────────────────────────────────────────────────
    test('TC-34 Should select bank transfer option', async ({
        homePage,
        loginPage,
        modelPage,
        page,
    }) => {
        const configuratorPage = await loginAndReachPayment({ homePage, loginPage, modelPage });

        const paymentPage = new (await import('../pages/PaymentPage')).PaymentPage(page);
        await paymentPage.bankTransferOption.click();
        await paymentPage.assertBankTransferOptionVisible();
    });

    // Pending Cases ──────────────────────────────────────────────────────────
    const pendingCases: [string, string][] = [
        ['TC-1 Should display sign-up form correctly', 'Sign-up entry point and selectors are not defined yet.'],
        ['TC-2 Should allow user to sign up with valid information', 'Requires disposable email data strategy.'],
        ['TC-3 Should show error for invalid sign-up information', 'Needs exact validation messages and sign-up page locators.'],
        ['TC-11 Should allow user to create an order with valid information', 'Completing real order is destructive and requires controlled test data.'],
        ['TC-12 Should show error for invalid order information', 'Missing exact required fields and expected error copy.'],
        ['TC-14 Should allow user to complete payment with valid information', 'Final payment submission is destructive in shared staging.'],
        ['TC-15 Should show error for invalid payment information', 'Expected payment failure message/content is undefined.'],
        ['TC-17 Should navigate to the explore section when clicked', 'Explore target selector/URL not stable.'],
        ['TC-20 Should be logged in to navigate to checkout', 'Redirect behavior for unauthenticated users not defined.'],
        ['TC-21 Should display checkout page in LTR', 'Checkout URL and locale behavior for LTR not specified.'],
        ['TC-22 Should enter address details in checkout', 'Address form fields/test data not defined.'],
        ['TC-23 Should navigate to choose payment page from checkout', 'Checkout-to-payment selectors missing.'],
        ['TC-24 Should enter down payment amount in checkout', 'Down payment input constraints not provided.'],
        ['TC-25 Should reflect updated total after entering down payment', 'Pricing formulas/expected totals not specified.'],
        ['TC-26 Should validate file size and format for down payment documents', 'Needs upload widget selectors and explicit rejection text.'],
        ['TC-27 Should display error message for invalid file types/size', 'Missing exact validation message and negative test files.'],
        ['TC-28 Should select showroom delivery option and choose a city', 'Delivery options not stable yet.'],
        ['TC-29 Should use home delivery option with user address', 'Requires address fixture and home delivery fields.'],
        ['TC-30 Should add a different address for home delivery', 'Needs alternate address workflow details.'],
        ['TC-32 Should handle payment failure during full payment', 'Needs deterministic gateway failure simulation.'],
        ['TC-35 Should allow multiple payments if full amount is not entered', 'Requires multi-payment state transitions.'],
        ['TC-36 Should display user-friendly message if payment fails', 'Expected user-facing failure copy not provided.'],
        ['TC-37 Should display order details correctly in Arabic', 'Needs deterministic order fixture and Arabic order-details URL.'],
        ['TC-38 Should display order details correctly in English', 'Needs deterministic order fixture and EN order-details URL.'],
        ['TC-39 Should send email notifications after order creation', 'Requires backend email verification integration.'],
        ['TC-40 Should send user notification after order creation', 'Requires notification service hooks.'],
        ['TC-41 Should display thank-you page', 'Requires successful payment/order completion fixture.'],
        ['TC-42 Should approve first bank transfer to complete another payment', 'Backoffice approval flow is out of frontend scope.'],
        ['TC-43 Should approve payment to complete order', 'Backoffice approval flow is out of frontend scope.'],
        ['TC-46 Should reject order if first transfer is rejected', 'Depends on backoffice rejection workflow.'],
        ['TC-47 Should not reject order if second transfer is rejected', 'Depends on multi-transfer backend workflow.'],
        ['TC-48 Should display reject reason', 'Depends on backoffice rejection and seeded order state.'],
    ];

    for (const [title, reason] of pendingCases) {
        test(title, async () => {
            test.fixme(true, reason);
        });
    }
});
