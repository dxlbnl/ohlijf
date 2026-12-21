import { expect, test } from '@playwright/test';

test.describe('/voluit', () => {
	test('shows the sales page without menu and with the pre-sale offer', async ({ page }) => {
		await page.goto('/voluit');
		await expect(page.getByRole('heading', { level: 1 })).toContainText('VOLUIT!');
		await expect(page.getByRole('navigation', { name: 'Hoofdmenu' })).not.toBeAttached();
		const aanmelden = page.locator('#aanmelden');
		await expect(aanmelden).toContainText('697,-');
		await expect(page.locator('body')).not.toContainText('Aurinke');
		// Pre-sale: CTAs jump to the price, only the offer button goes to the order form.
		await expect(page.locator('a[href="https://ohlijf.systeme.io/voluit-pre27"]')).toHaveCount(1);
		await expect(page.locator('a[href="#aanmelden"]')).toHaveCount(6);
	});

	test('/training forwards to /voluit', async ({ page }) => {
		await page.goto('/training');
		await expect(page).toHaveURL(/\/voluit$/);
		await expect(page.getByRole('heading', { level: 1 })).toContainText('VOLUIT!');
	});
});
