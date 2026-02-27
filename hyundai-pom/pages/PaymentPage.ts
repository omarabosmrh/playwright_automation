import path from 'path';
import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type PaymentMethod = 'full' | 'card' | 'bank-transfer';

export class PaymentPage extends BasePage {
    // ── Locators ──────────────────────────────────────────────────────────────
    readonly choosePaymentMethodButton = this.page.getByRole('button', {
        name: /Choose payment method|اختر طريقة الدفع/i,
    });
    readonly fullPaymentOption = this.page.getByText(/Full payment|الدفع الكامل/i);
    readonly cardPaymentOption = this.page.getByText(/Card payment|بطاقة|بطاق/).first();
    readonly bankTransferOption = this.page.getByText(/Bank transfer|التحويل البنكي/i).first();

    readonly chooseCityDropdown = this.page.getByText(/Choose city|اختر المدينة/i);
    readonly chooseShowroomDropdown = this.page.getByText(/Choose showroom|اختر المعرض/i);
    readonly bankTransferReferenceInput = this.page.getByRole('textbox').first();

    readonly submitPaymentProofButton = this.page.getByRole('button', {
        name: /Submit payment proof|تقديم إثبات الدفع/i,
    });

    private readonly svgUploadTrigger = this.page.locator('.flex.flex-col > svg').first();
    private readonly dropZoneUpload = this.page
        .locator('div')
        .filter({ hasText: /^اسحب وأفلت الملفات هنا او$/ })
        .getByRole('img');

    constructor(page: Page, private readonly dummyImagePath?: string) {
        super(page);
    }

    // ── Actions ───────────────────────────────────────────────────────────────

    /** Open the payment method selector panel. */
    async openPaymentMethodPanel(): Promise<void> {
        await this.choosePaymentMethodButton.click();
    }

    /** Select a payment method from the panel. */
    async selectPaymentMethod(method: PaymentMethod): Promise<void> {
        await this.openPaymentMethodPanel();
        switch (method) {
            case 'full':
                await this.fullPaymentOption.click();
                break;
            case 'card':
                await this.cardPaymentOption.click();
                break;
            case 'bank-transfer':
                await this.bankTransferOption.click();
                break;
        }
    }

    /** Select a showroom city by visible name. */
    async selectCity(cityName: string): Promise<void> {
        await this.chooseCityDropdown.click();
        await this.page.getByRole('option', { name: cityName }).click();
    }

    /** Select a showroom by visible label text. */
    async selectShowroom(showroomText: string): Promise<void> {
        await this.chooseShowroomDropdown.click();
        await this.page.getByText(showroomText).click();
    }

    /** Fill in the bank transfer reference number. */
    async fillBankTransferReference(reference: string): Promise<void> {
        await this.bankTransferReferenceInput.click();
        await this.bankTransferReferenceInput.fill(reference);
    }

    /**
     * Upload a file to an upload trigger.
     * Tries filechooser event first, falls back to direct input[type=file] injection.
     */
    private async uploadFile(
        triggerLocator: ReturnType<typeof this.page.locator>,
        filePath: string,
    ): Promise<void> {
        const uploadAndWait = async (): Promise<void> => {
            try {
                const [fileChooser] = await Promise.all([
                    this.page.waitForEvent('filechooser', { timeout: 3_000 }),
                    triggerLocator.click(),
                ]);
                await fileChooser.setFiles(filePath);
            } catch {
                await triggerLocator.click();
                await this.page.locator('input[type="file"]').first().setInputFiles(filePath);
            }
        };

        await Promise.all([
            this.page
                .waitForResponse(
                    (res) =>
                        ['POST', 'PUT', 'PATCH'].includes(res.request().method()) &&
                        res.status() >= 200 &&
                        res.status() < 300 &&
                        res.request().resourceType() !== 'document',
                    { timeout: 15_000 },
                )
                .catch(() => this.page.waitForLoadState('networkidle')),
            uploadAndWait(),
        ]);

        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Upload the dummy image `count` times via the SVG upload trigger,
     * then once via the drop zone.
     */
    async uploadPaymentProofDocuments(count = 4): Promise<void> {
        if (!this.dummyImagePath) {
            throw new Error('dummyImagePath is required to upload payment proof documents.');
        }
        for (let i = 0; i < count; i++) {
            await this.svgUploadTrigger.waitFor({ state: 'visible' });
            await this.uploadFile(this.svgUploadTrigger, this.dummyImagePath);
        }
        await this.dropZoneUpload.waitFor({ state: 'visible' });
        await this.uploadFile(this.dropZoneUpload, this.dummyImagePath);
    }

    /** Submit the payment proof form and wait for thank-you redirect or network response. */
    async submitPaymentProof(): Promise<void> {
        await this.submitPaymentProofButton.waitFor({ state: 'visible' });
        await Promise.all([
            Promise.race([
                this.page.waitForURL(/thank-you/, { timeout: 30_000 }),
                this.page.waitForResponse(
                    (res) =>
                        ['POST', 'PUT', 'PATCH'].includes(res.request().method()) &&
                        res.status() >= 200 &&
                        res.status() < 300 &&
                        res.request().resourceType() !== 'document',
                    { timeout: 30_000 },
                ),
            ]),
            this.submitPaymentProofButton.click(),
        ]);
        await this.page.waitForLoadState('networkidle');
    }

    // ── Assertions ────────────────────────────────────────────────────────────

    async assertPaymentMethodPanelVisible(): Promise<void> {
        await expect(this.choosePaymentMethodButton).toBeVisible();
    }

    async assertFullPaymentOptionVisible(): Promise<void> {
        await expect(this.fullPaymentOption.first()).toBeVisible();
    }

    async assertCardPaymentOptionVisible(): Promise<void> {
        await expect(this.cardPaymentOption).toBeVisible();
    }

    async assertBankTransferOptionVisible(): Promise<void> {
        await expect(this.bankTransferOption).toBeVisible();
    }
}
