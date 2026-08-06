import { test, expect } from '@playwright/test';

test.describe('Assertions Practice', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('heading has correct text', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Intern Dashboard' })
    ).toHaveText('Intern Dashboard');
  });

  test('theme toggle button contains Dark', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: /switch to dark mode/i })
    ).toContainText('Dark');
  });

  test('name input is empty initially', async ({ page }) => {
    await expect(
      page.getByPlaceholder('Intern Name')
    ).toHaveValue('');
  });

  test('score input is 0 initially', async ({ page }) => {
    await expect(
      page.getByPlaceholder('Score')
    ).toHaveValue('0');
  });

  test('role dropdown defaults to Frontend', async ({ page }) => {
    await expect(
      page.getByRole('combobox')
    ).toHaveValue('Frontend');
  });

  test('present checkbox is checked', async ({ page }) => {
    await expect(
      page.getByRole('checkbox', { name: 'Present' })
    ).toBeChecked();
  });

  test('Add Intern button is enabled', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Add Intern' })
    ).toBeEnabled();
  });

  test('theme toggle is enabled', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: /switch to dark mode/i })
    ).toBeEnabled();
  });

  test('validation message is hidden initially', async ({ page }) => {
    await expect(
      page.getByText('Name is required')
    ).toHaveCount(0);
  });

  test('Remove buttons count is 4', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Remove' })
    ).toHaveCount(4);
  });

  test('Rahul is visible', async ({ page }) => {
    await expect(
      page.getByText(/Rahul/).last()
    ).toBeVisible();
  });

  test('Priya is visible', async ({ page }) => {
    await expect(
      page.getByText(/Priya/).last()
    ).toBeVisible();
  });
});