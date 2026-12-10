import { expect, test } from '@playwright/test';

test.describe('/voluit', () => {
	test('shows the sales page without menu and with the pre-sale offer', async ({ page }) => {
		await page.goto('/voluit');
		await expect(page.getByRole('heading', { level: 1 })).toContainText('VOLUIT!');
		await expect(page.getByRole('navigation', { name: 'Hoofdmenu' })).not.toBeAttached();
		const aanbod = page.locator('#aanbod');
		await expect(aanbod).toContainText('770,-');
		await expect(aanbod).toContainText('5 termijnen van 154,-');
		await expect(page.locator('body')).not.toContainText('Aurinke');
		await expect(page.locator('#groepstraining a')).toHaveAttribute(
			'href',
			'https://ohlijf.systeme.io/voluit-pre27'
		);
		await expect(page.locator('a[href="#aanbod"]')).toHaveCount(0);
	});

	test('/training forwards to /voluit', async ({ page }) => {
		await page.goto('/training');
		await expect(page).toHaveURL(/\/voluit$/);
		await expect(page.getByRole('heading', { level: 1 })).toContainText('VOLUIT!');
	});
});
