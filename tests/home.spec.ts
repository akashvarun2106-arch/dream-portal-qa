import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Dream Portal - Home (index.html)', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.open();
  });

  test('loading animation appears and disappears within ~3 seconds', async () => {
    await homePage.assertLoaderShowsAndHides();
  });

  test('main content and "My Dreams" button become visible after load', async () => {
    await homePage.assertLoaderShowsAndHides();
    await homePage.assertMainContentVisible();
  });

  test('clicking "My Dreams" opens dreams-diary.html and dreams-total.html in new tabs', async () => {
    await homePage.assertLoaderShowsAndHides();
    const openedPages = await homePage.clickMyDreamsExpectingTwoTabs();

    const urls = openedPages.map((p) => p.url());
    const normalizedUrls = urls.map((u) => u.replace(/\/$/, ''));

    expect(
      normalizedUrls.some((u) => u.includes('dreams-diary.html')),
      `Expected one opened tab to be dreams-diary.html. Got: ${normalizedUrls.join(', ')}`
    ).toBe(true);

    expect(
      normalizedUrls.some((u) => u.includes('dreams-total.html')),
      `Expected one opened tab to be dreams-total.html. Got: ${normalizedUrls.join(', ')}`
    ).toBe(true);

    for (const p of openedPages) await p.close();
  });
});
