import { Page } from '@playwright/test';

/**
 * BasePage
 * Shared helpers that every page object can use.
 * NOTE: Selectors throughout this suite were written against the rendered
 * DOM of https://arjitnigam.github.io/myDreams/. If the site markup changes,
 * update the locator getters in the relevant page object only — tests
 * should never need to touch raw selectors directly (POM contract).
 */
export class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path: string = '', waitUntil: 'load' | 'domcontentloaded' | 'networkidle' | 'commit' = 'domcontentloaded') {
    const target = path.startsWith('/') ? path.slice(1) : path;
    await this.page.goto(target, { waitUntil });
    await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => undefined);
  }

  async waitForLoadState() {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => undefined);
  }

  async title(): Promise<string> {
    return this.page.title();
  }
}
