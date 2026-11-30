import { expect, Locator, Page } from '@playwright/test';

/** Page Object com seletores semânticos e escopos por componente. */
export class PlayLabPage {
  readonly page: Page;
  readonly userTable: Locator;
  readonly userSearch: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userTable = page.locator('table').filter({ has: page.getByTestId('sort-name') });
    this.userSearch = page.getByPlaceholder('Search users...');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await expect(this.page.getByRole('heading', { name: /Master Playwright/i })).toBeVisible();
  }

  async openUsers(): Promise<void> {
    await this.page.getByRole('heading', { name: 'User Management' }).scrollIntoViewIfNeeded();
    await expect(this.userTable).toBeVisible();
  }

  userRows(): Locator {
    return this.userTable.locator('tbody tr');
  }

  nameSortHeader(): Locator {
    return this.userTable.getByTestId('sort-name');
  }

  entriesSummary(): Locator {
    return this.page.getByText(/Showing\s+\d+-\d+\s+of\s+\d+\s+entries/i);
  }

  emptyEntriesSummary(): Locator {
    return this.page.getByText(/Showing\s+\d+-\d+\s+of\s+0\s+entries/i);
  }

  async visibleUserNames(): Promise<string[]> {
    const rows = this.userRows();
    const count = await rows.count();
    const names: string[] = [];
    for (let index = 0; index < count; index += 1) {
      names.push((await rows.nth(index).locator('td').nth(2).innerText()).trim());
    }
    return names;
  }

  async firstVisibleUserName(): Promise<string> {
    const name = (await this.userRows().first().locator('td').nth(2).innerText()).trim();
    expect(name).not.toBe('');
    return name;
  }

  async searchUser(nameOrEmail: string): Promise<void> {
    await this.userSearch.fill(nameOrEmail);
  }

  /** A ordem inicial já é alfabética; o segundo clique força o sentido inverso. */
  async toggleNameSort(): Promise<string[]> {
    const header = this.nameSortHeader();
    const before = await this.visibleUserNames();
    await header.click();
    await header.click();
    return before;
  }

  async openRegistrationForm(): Promise<void> {
    await this.page.getByRole('heading', { name: 'Registration Form' }).scrollIntoViewIfNeeded();
  }

  async fillRegistration(data: { fullName: string; email: string; password: string }): Promise<void> {
    await this.page.getByTestId('input-fullname').fill(data.fullName);
    await this.page.getByTestId('input-email').fill(data.email);
    await this.page.locator('input[type="password"]').first().fill(data.password);
    await this.page.getByRole('checkbox', { name: /Terms & Conditions/i }).check();
  }

  async submitRegistration(): Promise<void> {
    await this.page.getByRole('button', { name: 'Register', exact: true }).click();
  }

  async expectRegistrationSuccess(): Promise<void> {
    await this.msgRegistrationSuccess();
    await expect(this.page.getByText(/Registration successful!| Welcome aboard./i)).toBeVisible();
  }

  async registerWithValidData(data: { fullName: string; email: string; password: string }): Promise<void> {
    await this.openRegistrationForm();
    await this.fillRegistration(data);
    await this.submitRegistration();
    await this.expectRegistrationSuccess();
  }

  async openDelayedDropdown(): Promise<void> {
    await this.page.getByRole('heading', { name: 'Delayed Dropdown' }).scrollIntoViewIfNeeded();
  }

  async msgRegistrationSuccess(): Promise<void> {
    await this.page.getByTestId('form-success').scrollIntoViewIfNeeded();
  }
}
