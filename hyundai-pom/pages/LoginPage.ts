import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    // ── Locators ──────────────────────────────────────────────────────────────
    readonly emailInput = this.page.getByRole('textbox', {
        name: /Email address|عنوان البريد الإلكتروني/i,
    });
    readonly passwordInput = this.page.getByRole('textbox', {
        name: /Password|كلمة المرور/i,
    });
    readonly loginButton = this.page.getByRole('button', {
        name: /Log in|تسجيل الدخول/i,
    });
    readonly errorMessage = this.page.getByText(/invalid|error|incorrect|خطأ|غير صحيح/i).first();

    constructor(page: Page) {
        super(page);
    }

    // ── Actions ───────────────────────────────────────────────────────────────

    /**
     * Fill and submit the login form.
     * Call this AFTER calling `HomePage.openLoginModal()`.
     */
    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.waitForPageLoad();
    }

    /**
     * Attempt a login with deliberately wrong credentials to trigger an error.
     */
    async loginWithInvalidCredentials(
        email = 'invalid.user@example.com',
        password = 'Invalid123!',
    ): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    // ── Assertions ────────────────────────────────────────────────────────────

    async assertLoginFormVisible(): Promise<void> {
        await expect(this.emailInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.loginButton).toBeVisible();
    }

    async assertLoginErrorVisible(): Promise<void> {
        await expect(this.errorMessage).toBeVisible();
    }
}
