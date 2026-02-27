import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ConfiguratorPage } from './ConfiguratorPage';

export class ModelPage extends BasePage {
    // ── Locators ──────────────────────────────────────────────────────────────
    readonly orderNowButton = this.page
        .getByRole('button', { name: /Order now|اطلبه الآن/i })
        .first();

    constructor(
        page: Page,
        private readonly baseUrl: string,
        private readonly dealerPath: string,
    ) {
        super(page);
    }

    // ── Actions ───────────────────────────────────────────────────────────────

    /** Navigate directly to a model page by its slug. */
    async goto(modelSlug: string): Promise<void> {
        await this.navigate(
            `${this.baseUrl}${this.dealerPath}/models/${modelSlug}`,
            { waitUntil: 'networkidle', timeout: 60_000 },
        );
        await expect(this.page).toHaveURL(
            new RegExp(`${this.dealerPath}/models/${modelSlug}`),
        );
    }

    /**
     * Click "Order now" and handle the case where the configurator
     * opens in a new browser tab. Returns the ConfiguratorPage object.
     */
    async openConfigurator(): Promise<ConfiguratorPage> {
        await expect(this.orderNowButton).toBeVisible({ timeout: 20_000 });
        await this.waitForOverlayToClear();

        const context = this.page.context();
        let activePage = this.page;

        for (let attempt = 0; attempt < 3; attempt++) {
            const newPagePromise = context
                .waitForEvent('page', { timeout: 5_000 })
                .catch(() => null);

            await this.orderNowButton.click({ timeout: 15_000 });

            const newPage = await newPagePromise;
            if (newPage) {
                activePage = newPage;
                await new BasePage(activePage).waitForPageLoad();
            } else {
                await new BasePage(activePage).waitForPageLoad();
            }

            if (/\/configurator\//i.test(activePage.url())) {
                return new ConfiguratorPage(activePage);
            }
        }

        throw new Error('Unable to open configurator after clicking "Order now".');
    }

    // ── Assertions ────────────────────────────────────────────────────────────

    async assertOrderNowButtonVisible(): Promise<void> {
        await expect(this.orderNowButton).toBeVisible({ timeout: 20_000 });
    }
}
