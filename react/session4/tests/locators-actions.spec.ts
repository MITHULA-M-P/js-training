import { test, expect } from '@playwright/test';

test.describe('Locator Chaining and Filtering', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });
test("find Rahul's Remove button", async ({ page }) => {
  const rahulCard = page.getByText("Rahul — Score: 92").locator("..");

  await expect(
    rahulCard.getByRole("button", { name: "Remove" })
  ).toBeVisible();
});
test("find Priya's score using filter", async ({ page }) => {

  const priyaRow = page
    .getByRole('row')
    .filter({ hasText: 'Priya' });

  await expect(priyaRow).toBeVisible();

  await expect(
    priyaRow.getByText('78')
  ).toBeVisible();

});

  

});