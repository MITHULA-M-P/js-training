import { test, expect } from '@playwright/test';

test.describe('Add Intern Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

 test('adds a new intern', async ({ page }) => {
  // Verify initial state
  await expect(
    page.getByRole('button', { name: 'Remove' })
  ).toHaveCount(4);

  // Fill the form
  await page.getByPlaceholder('Intern Name').fill('Vikram');
  await page.getByPlaceholder('Score').fill('88');

  // Submit
  await page.getByRole('button', { name: 'Add Intern' }).click();

  // Wait until the new intern is added
  await expect(
    page.getByRole('button', { name: 'Remove' })
  ).toHaveCount(5);

  // Verify Vikram is displayed
  await expect(
    page.getByText('Vikram', { exact: true })
  ).toBeVisible();
});

  test('clears the form after submit', async ({ page }) => {
    await page.getByPlaceholder('Intern Name').fill('Vikram');
    await page.getByPlaceholder('Score').fill('88');

    await page.getByRole('button', { name: 'Add Intern' }).click();

    await expect(
      page.getByPlaceholder('Intern Name')
    ).toHaveValue('');

    await expect(
      page.getByPlaceholder('Score')
    ).toHaveValue('0');
  });

  test('shows validation error for empty name', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Intern' }).click();

    await expect(
      page.getByText('Name is required')
    ).toBeVisible();
  });

  test('does not add invalid intern', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Intern' }).click();

    await expect(
      page.getByRole('button', { name: 'Remove' })
    ).toHaveCount(4);
  });

  test('validation disappears after valid submit', async ({ page }) => {
    await page.getByRole('button', { name: 'Add Intern' }).click();

    await expect(
      page.getByText('Name is required')
    ).toBeVisible();

    await page.getByPlaceholder('Intern Name').fill('Vikram');
    await page.getByPlaceholder('Score').fill('88');

    await page.getByRole('button', { name: 'Add Intern' }).click();

    await expect(
      page.getByText('Name is required')
    ).toHaveCount(0);
  });
});

test.describe('Remove Intern Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('removes the first intern', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Remove' })
    ).toHaveCount(4);

    await page.getByRole('button', { name: 'Remove' }).first().click();

    await expect(
      page.getByRole('button', { name: 'Remove' })
    ).toHaveCount(3);
  });

  test('Rahul is removed', async ({ page }) => {
    await expect(
      page.getByText(/Rahul — Score:/)
    ).toBeVisible();

    await page.getByRole('button', { name: 'Remove' }).first().click();

    await expect(
      page.getByText(/Rahul — Score:/)
    ).toHaveCount(0);
  });
});

test.describe('Theme Toggle Journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('switches to Light mode', async ({ page }) => {
    await page
      .getByRole('button', { name: /switch to dark mode/i })
      .click();

    await expect(
      page.getByRole('button', { name: /switch to light mode/i })
    ).toBeVisible();
  });

  test('switches back to Dark mode', async ({ page }) => {
    const toggle = page.getByRole('button', {
      name: /switch to dark mode/i,
    });

    await toggle.click();

    await page
      .getByRole('button', { name: /switch to light mode/i })
      .click();

    await expect(toggle).toBeVisible();
  });
});