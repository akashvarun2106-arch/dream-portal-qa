import { test, expect } from '@playwright/test';
import { DreamsTotalPage } from '../pages/DreamsTotalPage';
import { DreamDiaryPage } from '../pages/DreamDiaryPage';
import { EXPECTED_STATS, EXPECTED_RECURRING_DREAM_NAMES } from '../utils/testData';

test.describe('Dream Portal - Summary (dreams-total.html)', () => {
  let totalsPage: DreamsTotalPage;

  test.beforeEach(async ({ page }) => {
    totalsPage = new DreamsTotalPage(page);
    await totalsPage.open();
  });

  test('summary stats match expected counts', async () => {
    const stats = await totalsPage.getAllStats();
    expect(stats.goodDreams).toBe(EXPECTED_STATS.goodDreams);
    expect(stats.badDreams).toBe(EXPECTED_STATS.badDreams);
    expect(stats.totalDreams).toBe(EXPECTED_STATS.totalDreams);
    expect(stats.recurringDreams).toBe(EXPECTED_STATS.recurringDreams);
  });

  test('good + bad dream counts add up to total dreams', async () => {
    const stats = await totalsPage.getAllStats();
    expect(stats.goodDreams + stats.badDreams).toBe(stats.totalDreams);
  });
});

test.describe('Dream Portal - Cross-page recurring dream validation', () => {
  test('"Flying over mountains" and "Lost in maze" are counted as recurring, derived from the diary table', async ({
    page,
  }) => {
    const diaryPage = new DreamDiaryPage(page);
    await diaryPage.open();

    const recurringNames = await diaryPage.getRecurringDreamNames();

    for (const expectedName of EXPECTED_RECURRING_DREAM_NAMES) {
      expect(
        recurringNames,
        `Expected "${expectedName}" to appear more than once in the diary table`
      ).toContain(expectedName);
    }
    expect(recurringNames.length).toBe(EXPECTED_RECURRING_DREAM_NAMES.length);
  });

  test('recurring count from the diary matches the "Recurring Dreams" stat on the summary page', async ({
    page,
  }) => {
    const diaryPage = new DreamDiaryPage(page);
    await diaryPage.open();
    const recurringFromDiary = await diaryPage.getRecurringDreamNames();

    const totalsPage = new DreamsTotalPage(page);
    await totalsPage.open();
    const recurringStat = await totalsPage.getStat('Recurring Dreams');

    expect(recurringFromDiary.length).toBe(recurringStat);
  });
});
