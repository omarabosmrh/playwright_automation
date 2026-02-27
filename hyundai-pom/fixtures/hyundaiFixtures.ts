import path from 'path';
import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { ModelPage } from '../pages/ModelPage';
import { ConfiguratorPage } from '../pages/ConfiguratorPage';
import { PaymentPage } from '../pages/PaymentPage';

// ── Environment / Config ────────────────────────────────────────────────────
export const ENV = {
    baseUrl: process.env.HYUNDAI_BASE_URL ?? 'https://hyundaiksa.staging.paralleltech.solutions',
    dealerPath: process.env.HYUNDAI_DEALER_PATH ?? '/ar/mynaghi',
    modelSlug: process.env.HYUNDAI_MODEL_SLUG ?? 'santa-fe',
    email: process.env.HYUNDAI_EMAIL ?? '',
    password: process.env.HYUNDAI_PASSWORD ?? '',
    dummyImage: path.resolve(__dirname, '..', '..', 'fixtures', 'dummy-image.png'),
};

// ── Custom Fixture Types ────────────────────────────────────────────────────
type HyundaiFixtures = {
    homePage: HomePage;
    loginPage: LoginPage;
    modelPage: ModelPage;
    configuratorPage: ConfiguratorPage;
    paymentPage: PaymentPage;
};

// ── Extended Test Object ────────────────────────────────────────────────────
export const test = base.extend<HyundaiFixtures>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page, ENV.baseUrl, ENV.dealerPath));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    modelPage: async ({ page }, use) => {
        await use(new ModelPage(page, ENV.baseUrl, ENV.dealerPath));
    },
    configuratorPage: async ({ page }, use) => {
        await use(new ConfiguratorPage(page));
    },
    paymentPage: async ({ page }, use) => {
        await use(new PaymentPage(page, ENV.dummyImage));
    },
});

export { expect } from '@playwright/test';
