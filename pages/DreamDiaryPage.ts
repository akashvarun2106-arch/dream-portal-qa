import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export interface DreamRow {
  name: string;
  daysAgo: string;
  type: string;
}

export class DreamDiaryPage extends BasePage {
  readonly table: Locator;
  readonly headerRow: Locator;
  readonly bodyRows: Locator;

  constructor(page: Page) {
    super(page);
    this.table = page.getByRole('table');
    this.headerRow = this.table.locator('thead tr');
    // Body rows: all <tr> excluding the header row.
    this.bodyRows = this.table.locator('tbody tr');
  }

  async open() {
    await this.goto('dreams-diary.html');
    await this.waitForLoadState();
    await expect(this.table).toBeVisible();
  }

  async rowCount(): Promise<number> {
    return this.bodyRows.count();
  }

  /** Reads all rows into structured data: [Dream Name, Days Ago, Dream Type]. */
  async getAllRows(): Promise<DreamRow[]> {
    const count = await this.rowCount();
    const rows: DreamRow[] = [];
    for (let i = 0; i < count; i++) {
      const row = this.bodyRows.nth(i);
      const cells = row.locator('td');
      const cellCount = await cells.count();
      expect(cellCount, `Row ${i} should have exactly 3 columns`).toBe(3);

      const name = (await cells.nth(0).innerText()).trim();
      const daysAgo = (await cells.nth(1).innerText()).trim();
      const type = (await cells.nth(2).innerText()).trim();
      rows.push({ name, daysAgo, type });
    }
    return rows;
  }

  async getDreamNames(): Promise<string[]> {
    const rows = await this.getAllRows();
    return rows.map((r) => r.name);
  }

  async getDreamTypes(): Promise<string[]> {
    const rows = await this.getAllRows();
    return rows.map((r) => r.type);
  }

  /** Counts occurrences of each dream name — used to detect recurring entries. */
  async getRecurringDreamNames(): Promise<string[]> {
    const names = await this.getDreamNames();
    const counts = new Map<string, number>();
    for (const n of names) counts.set(n, (counts.get(n) ?? 0) + 1);
    return [...counts.entries()].filter(([, c]) => c > 1).map(([n]) => n);
  }
}
