import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DreamsTotalPage extends BasePage {
  readonly table: Locator;
  readonly rows: Locator;

  constructor(page: Page) {
    super(page);
    this.table = page.getByRole('table');
    this.rows = this.table.locator('tr');
  }

  async open() {
    await this.goto('dreams-total.html');
    await this.waitForLoadState();
    await expect(this.table).toBeVisible();
  }

  /**
   * Looks up a stat by its row label (e.g. "Good Dreams", "Total Dreams")
   * and returns the numeric value from the adjacent cell. Works regardless
   * of row order, which keeps this resilient to markup reordering.
   */
  async getStat(label: string): Promise<number> {
    const row = this.table.locator('tr', { hasText: label });
    await expect(row, `Row for "${label}" should exist`).toHaveCount(1);
    const cells = row.locator('td, th');
    const lastCellText = await cells.last().innerText();
    const value = parseInt(lastCellText.trim(), 10);
    expect(Number.isNaN(value), `Stat for "${label}" should be numeric`).toBe(false);
    return value;
  }

  async getAllStats(): Promise<Record<string, number>> {
    return {
      goodDreams: await this.getStat('Good Dreams'),
      badDreams: await this.getStat('Bad Dreams'),
      totalDreams: await this.getStat('Total Dreams'),
      recurringDreams: await this.getStat('Recurring Dreams'),
    };
  }
}
