import { type Page } from '@playwright/test';

export class BasePage {
    constructor(protected readonly page: Page) { }

    /** Wait for the page to be fully loaded (DOM + network idle). */
    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('networkidle');
    }

    /** Wait for any blocking overlay/preloader to disappear. */
    async waitForOverlayToClear(): Promise<void> {
        const overlay = this.page.locator('div.perloader');
        await overlay.waitFor({ state: 'hidden', timeout: 20_000 }).catch(() => undefined);
    }

    /** Dismiss the cookie consent popup if it is visible. */
    async dismissCookieBannerIfVisible(): Promise<void> {
        const closeBtn = this.page.getByRole('button', {
            name: /Close cookie consent popup/i,
        });
        if (await closeBtn.isVisible().catch(() => false)) {
            await closeBtn.click();
        }
    }

    /** Navigate to an absolute or relative URL. */
    async navigate(
        url: string,
        options?: { waitUntil?: 'load' | 'domcontentloaded' | 'networkidle'; timeout?: number },
    ): Promise<void> {
        await this.page.goto(url, {
            waitUntil: options?.waitUntil ?? 'domcontentloaded',
            timeout: options?.timeout ?? 60_000,
        });
    }
}
