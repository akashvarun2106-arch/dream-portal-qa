import { test, expect } from '@playwright/test';
import { DreamDiaryPage } from '../pages/DreamDiaryPage';
import { classifyDream } from '../utils/aiClassifier';

/**
 * Bonus Part 2: AI-Based Validation
 * For each dream name in the diary table, ask an LLM to classify it as
 * Good/Bad and compare against the table's own Dream Type column.
 *
 * Skipped automatically if OPENAI_API_KEY isn't set, so the rest of the
 * suite (Part 1) still runs green without an API key.
 */
const hasApiKey = !!process.env.OPENAI_API_KEY;

test.describe('Dream Portal - Bonus: AI dream sentiment validation', () => {
  test.skip(!hasApiKey, 'OPENAI_API_KEY not set — skipping AI validation tests');

  test('AI-classified sentiment matches the table\'s Dream Type for each dream', async ({ page }) => {
    const diaryPage = new DreamDiaryPage(page);
    await diaryPage.open();
    const rows = await diaryPage.getAllRows();

    const mismatches: string[] = [];

    for (const row of rows) {
      const aiVerdict = await classifyDream(row.name);
      if (aiVerdict !== row.type) {
        mismatches.push(
          `"${row.name}" — table says "${row.type}", AI says "${aiVerdict}"`
        );
      }
    }

    expect(
      mismatches,
      `AI/table sentiment mismatches found:\n${mismatches.join('\n')}`
    ).toEqual([]);
  });
});
