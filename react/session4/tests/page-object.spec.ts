import { test, expect } from '@playwright/test';
import { DashboardPage } from './pages/DashboardPage';

test.describe('Dashboard Page Object', () => {
  test('add intern using page object', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();

    await dashboard.addIntern('Vikram', '88');

    await expect(dashboard.nameInput).toHaveValue('');
    await expect(dashboard.scoreInput).toHaveValue('0');
  });

  test('remove intern using page object', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();

    await dashboard.expectRemoveCount(4);

    await dashboard.removeFirstIntern();

    await dashboard.expectRemoveCount(3);
  });

  test('toggle theme using page object', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();

    await dashboard.toggleTheme();
  });
});