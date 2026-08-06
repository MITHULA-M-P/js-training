import { expect, Locator, Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;

  readonly nameInput: Locator;
  readonly scoreInput: Locator;
  readonly roleDropdown: Locator;
  readonly presentCheckbox: Locator;
  readonly addButton: Locator;
  readonly themeToggle: Locator;
  readonly removeButtons: Locator;

  constructor(page: Page) {
    this.page = page;

    this.nameInput = page.getByPlaceholder('Intern Name');
    this.scoreInput = page.getByPlaceholder('Score');
    this.roleDropdown = page.getByRole('combobox');
    this.presentCheckbox = page.getByRole('checkbox', {
      name: 'Present',
    });
    this.addButton = page.getByRole('button', {
      name: 'Add Intern',
    });
    this.themeToggle = page.getByRole('button', {
      name: /switch to/i,
    });
    this.removeButtons = page.getByRole('button', {
      name: 'Remove',
    });
  }

  async goto() {
    await this.page.goto('/');
  }

  async addIntern(name: string, score: string) {
    await this.nameInput.fill(name);
    await this.scoreInput.fill(score);
    await this.addButton.click();
  }

  async removeFirstIntern() {
    await this.removeButtons.first().click();
  }

  async toggleTheme() {
    await this.themeToggle.click();
  }

  async expectRemoveCount(count: number) {
    await expect(this.removeButtons).toHaveCount(count);
  }

  async expectInternVisible(name: string) {
    await expect(
      this.page.getByText(name, { exact: true })
    ).toBeVisible();
  }
}