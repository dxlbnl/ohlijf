import { expect, test } from '@playwright/test';

// Requires SYSTEME_MOCK=true (see .env) so no real contacts are sent to Systeme.io.
test.describe('/interesselijst', () => {
	test('shows the interest list without menu', async ({ page }) => {
		await page.goto('/interesselijst');
		await expect(page.getByRole('heading', { level: 1 })).toContainText(/ik ga het anders doen/i);
		await expect(page.getByRole('navigation', { name: 'Hoofdmenu' })).not.toBeAttached();
	});

	test('confirms a valid signup', async ({ page }) => {
		await page.goto('/interesselijst');
		await page.getByLabel('Naam').fill('Test');
		await page.getByLabel('E-mail').fill('test@example.com');
		await page.getByRole('button', { name: 'YES, zet me op de lijst!' }).click();
		await expect(page.getByRole('status')).toContainText('Je staat op de lijst!');
	});
});
