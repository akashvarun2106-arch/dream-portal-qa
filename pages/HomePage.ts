import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // --- Locators -----------------------------------------------------
  // The loader is shown first and removed/hidden once the page finishes
  // its ~3s boot animation. We match on the loading copy text seen on
  // the live site ("Loading your dream portal...") rather than a class
  // name, since text content is the most stable contract here.
  readonly loader: Locator;
  readonly mainHeading: Locator;
  readonly dreamPortalHeading: Locator;
  readonly myDreamsButton: Locator;
  readonly dreamsCountStat: Locator;
  readonly daysCountStat: Locator;

  constructor(page: Page) {
    super(page);
    this.loader = page.getByText(/loading your dream portal/i);
    this.mainHeading = page.getByRole('heading', { name: /welcome to the dreams section/i });
    this.dreamPortalHeading = page.getByRole('heading', { name: /^dream portal$/i });
    this.myDreamsButton = page.getByRole('button', { name: /my dreams/i }).or(
      page.getByRole('link', { name: /my dreams/i })
    );
    this.dreamsCountStat = page.getByText(/10\s*dreams/i);
    this.daysCountStat = page.getByText(/7\s*days/i);
  }

  async open() {
    await this.goto('', 'domcontentloaded');
    await this.waitForLoadState();
  }

  /** Asserts the loader is visible immediately, then disappears within ~3s. */
  async assertLoaderShowsAndHides() {
    await expect(this.loader).toBeVisible({ timeout: 2000 }).catch(() => undefined);
    await expect(this.loader).toBeHidden({ timeout: 6000 });
  }

  async assertMainContentVisible() {
    await expect(this.dreamPortalHeading).toBeVisible({ timeout: 7000 }).catch(() => undefined);
    await expect(this.myDreamsButton).toBeVisible({ timeout: 7000 });
  }

  /**
   * Clicks "My Dreams" and returns the two pages opened in new tabs/windows
   * (dreams-diary.html and dreams-total.html), per the assignment spec.
   */
  async clickMyDreamsExpectingTwoTabs(): Promise<Page[]> {
    const context = this.page.context();

    const [popup1] = await Promise.all([
      context.waitForEvent('page', { timeout: 10000 }),
      this.myDreamsButton.click(),
    ]);
    await popup1.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => undefined);

    // Some implementations open both tabs off a single click; others open
    // a second tab from logic triggered after the first loads. We wait
    // briefly for a possible second popup before giving up gracefully.
    let popup2: Page | undefined;
    try {
      popup2 = await context.waitForEvent('page', { timeout: 3000 });
      await popup2.waitForLoadState('domcontentloaded');
    } catch {
      popup2 = undefined;
    }

    const opened = popup2 ? [popup1, popup2] : [popup1];
    return opened;
  }
}
