import { test, expect } from '@playwright/test';

test.describe('Self Learning - Screenshot', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('capture dashboard screenshot', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Intern Dashboard' })
    ).toBeVisible();

    await page.screenshot({
      path: 'test-results/dashboard.png',
      fullPage: true,
    });
  });
});