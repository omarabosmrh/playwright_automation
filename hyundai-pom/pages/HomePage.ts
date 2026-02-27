import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
    // ── Locators ──────────────────────────────────────────────────────────────
    readonly profileButton = this.page.getByRole('button', { name: /Profile/i });
    readonly signInLink = this.page.getByText(
        /Sign in with Hyundai Account|تسجيل الدخول باستخدام حساب هيونداي/i,
    );
    readonly exploreButton = this.page.getByRole('button', { name: /Explore|استكشف/i }).first();
    readonly heroBanners = this.page.locator('img[alt*="banner" i], section img, .swiper img');

    constructor(page: Page, private readonly baseUrl: string, private readonly dealerPath: string) {
        super(page);
    }

    // ── Actions ───────────────────────────────────────────────────────────────

    /** Go to the homepage and wait for it to be stable. */
    async goto(locale: 'en' | 'ar' = 'en'): Promise<void> {
        await this.navigate(`${this.baseUrl}/${locale}/mynaghi`);
        await this.waitForPageLoad();
    }

    /** Click the Profile button to open the user menu. */
    async openProfileMenu(): Promise<void> {
        await this.profileButton.click();
    }

    /** Open the login modal by clicking Profile → Sign-in link. */
    async openLoginModal(): Promise<void> {
        await this.openProfileMenu();
        await this.signInLink.click();
    }

    // ── Assertions ────────────────────────────────────────────────────────────

    async assertOnHomePage(locale: 'en' | 'ar' = 'en'): Promise<void> {
        await this.waitForPageLoad();
        await expect(this.page).toHaveURL(new RegExp(`/${locale}/mynaghi`));
    }

    async assertExploreButtonVisible(): Promise<void> {
        await expect(this.exploreButton).toBeVisible();
    }

    async assertHeroBannersVisible(): Promise<void> {
        await expect(this.heroBanners.first()).toBeVisible();
    }
}
