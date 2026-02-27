import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ConfiguratorPage extends BasePage {
    // ── Locators ──────────────────────────────────────────────────────────────
    readonly nextStepButton = this.page
        .getByRole('button', { name: /Next:|التالي:/i })
        .first();
    readonly paymentButton = this.page.getByRole('button', {
        name: /^Payment$|^الدفع$/i,
    });
    readonly summaryTab = this.page.getByRole('link', { name: /Summary|ملخص/i });
    readonly categoryStep = this.page.getByText('الفئة', { exact: true });

    constructor(page: Page) {
        super(page);
    }

    // ── Actions ───────────────────────────────────────────────────────────────

    /**
     * Step through all configurator wizard steps until the Payment button
     * becomes visible (up to `maxSteps` clicks).
     */
    async advanceToPaymentStep(maxSteps = 8): Promise<void> {
        for (let i = 0; i < maxSteps; i++) {
            if (await this.paymentButton.isVisible().catch(() => false)) return;
            if (!(await this.nextStepButton.isVisible().catch(() => false))) break;
            await this.nextStepButton.click();
            await this.waitForPageLoad();
        }

        // Fallback: click the summary tab if still not at payment
        if (await this.summaryTab.isVisible().catch(() => false)) {
            await this.summaryTab.click();
            await this.waitForPageLoad();
        }
    }

    /** Click the Payment button to proceed to checkout. */
    async clickPayment(): Promise<void> {
        await expect(this.paymentButton).toBeVisible({ timeout: 30_000 });
        await this.paymentButton.click();
        await this.waitForPageLoad();
    }

    // ── Assertions ────────────────────────────────────────────────────────────

    async assertOnConfigurator(): Promise<void> {
        await expect(this.page).toHaveURL(/\/configurator\//i);
    }

    async assertPaymentButtonVisible(): Promise<void> {
        await expect(this.paymentButton).toBeVisible({ timeout: 30_000 });
    }

    async assertCategoryStepVisible(): Promise<void> {
        await this.waitForPageLoad();
        await expect(this.categoryStep.first()).toBeVisible();
    }
}
