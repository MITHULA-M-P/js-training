import { test, expect } from '@playwright/test';

test.describe('Locator Chaining and Filtering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test("find Rahul's Remove button", async ({ page }) => {
    await expect(page.getByText(/Rahul — Score:/)).toBeVisible();

    const removeButton = page.getByRole('button', { name: 'Remove' }).first();

    await expect(removeButton).toBeVisible();
  });

  test("find Priya's score", async ({ page }) => {
    await expect(page.getByText(/Priya/).last()).toBeVisible();
    await expect(page.getByText('78').first()).toBeVisible();
  });

  // filter() is safer than nth() because it finds the correct element
  // by its content even if the order changes.
});

test.describe('Locator Index Helpers', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('first Remove button is visible', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Remove' }).first()
    ).toBeVisible();
  });

  test('last Remove button is visible', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Remove' }).last()
    ).toBeVisible();
  });

  test('second Remove button is visible', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Remove' }).nth(1)
    ).toBeVisible();
  });

  // nth() is dangerous because if the order changes,
  // it may point to a different intern.
});

test.describe('Actions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('fill name input', async ({ page }) => {
    const input = page.getByPlaceholder('Intern Name');

    await input.fill('Vikram');

    await expect(input).toHaveValue('Vikram');
  });

  test('fill score input', async ({ page }) => {
    const score = page.getByPlaceholder('Score');

    await score.fill('88');

    await expect(score).toHaveValue('88');
  });

  test('select Backend role', async ({ page }) => {
    const role = page.getByRole('combobox');

    await role.selectOption('Backend');

    await expect(role).toHaveValue('Backend');
  });

  test('checkbox checked by default', async ({ page }) => {
    const present = page.getByRole('checkbox', { name: 'Present' });

    await expect(present).toBeChecked();
  });

  test('uncheck checkbox', async ({ page }) => {
    const present = page.getByRole('checkbox', { name: 'Present' });

    await present.uncheck();

    await expect(present).not.toBeChecked();
  });

  test('check checkbox again', async ({ page }) => {
    const present = page.getByRole('checkbox', { name: 'Present' });

    await present.uncheck();
    await present.check();

    await expect(present).toBeChecked();
  });

 test('clear score input', async ({ page }) => {
  const score = page.getByPlaceholder('Score');

  await score.fill('90');
  await score.clear();

  await expect(score).toHaveValue('0');
});

  test('Tab moves focus', async ({ page }) => {
    const name = page.getByPlaceholder('Intern Name');
    const score = page.getByPlaceholder('Score');

    await name.focus();

    await page.keyboard.press('Tab');

    await expect(score).toBeFocused();
  });
});