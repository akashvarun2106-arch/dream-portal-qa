import { test, expect } from '@playwright/test';
import { DreamDiaryPage } from '../pages/DreamDiaryPage';
import { VALID_DREAM_TYPES } from '../utils/testData';

test.describe('Dream Portal - Dream Log (dreams-diary.html)', () => {
  let diaryPage: DreamDiaryPage;

  test.beforeEach(async ({ page }) => {
    diaryPage = new DreamDiaryPage(page);
    await diaryPage.open();
  });

  test('table contains exactly 10 dream entries', async () => {
    const count = await diaryPage.rowCount();
    expect(count).toBe(10);
  });

  test('dream type is only "Good" or "Bad" for every row', async () => {
    const types = await diaryPage.getDreamTypes();
    for (const type of types) {
      expect(VALID_DREAM_TYPES, `Unexpected dream type: "${type}"`).toContain(type);
    }
  });

  test('every row has all three columns filled (Dream Name, Days Ago, Dream Type)', async () => {
    const rows = await diaryPage.getAllRows();
    for (const [i, row] of rows.entries()) {
      expect(row.name, `Row ${i}: Dream Name should not be empty`).not.toBe('');
      expect(row.daysAgo, `Row ${i}: Days Ago should not be empty`).not.toBe('');
      expect(row.type, `Row ${i}: Dream Type should not be empty`).not.toBe('');
    }
  });
});
