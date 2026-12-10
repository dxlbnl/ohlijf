import { expect, test } from '@playwright/test';

test.describe('/voluit', () => {
	test('shows the sales page without menu and with the pre-sale offer', async ({ page }) => {
		await page.goto('/voluit');
		await expect(page.getByRole('heading', { level: 1 })).toContainText('VOLUIT!');
		await expect(page.getByRole('navigation', { name: 'Hoofdmenu' })).not.toBeAttached();
		const aanmelden = page.locator('#aanmelden');
		await expect(aanmelden).toContainText('970,-');
		await expect(aanmelden.getByRole('textbox', { name: 'Naam' })).toBeVisible();
		await expect(aanmelden.getByRole('button', { name: /interesselijst/ })).toBeVisible();
		await expect(page.locator('body')).not.toContainText('Aurinke');
		// For now only the interest list: every CTA jumps to the sign-up, no order form.
		await expect(page.locator('a[href*="systeme.io"]')).toHaveCount(0);
		await expect(page.locator('a[href="#aanmelden"]')).toHaveCount(6);
	});

	test('/training forwards to /voluit', async ({ page }) => {
		await page.goto('/training');
		await expect(page).toHaveURL(/\/voluit$/);
		await expect(page.getByRole('heading', { level: 1 })).toContainText('VOLUIT!');
	});
});
