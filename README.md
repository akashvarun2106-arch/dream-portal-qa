# Dream Portal — QA Automation Suite

Automated functional tests for the [Dream Portal](https://arjitnigam.github.io/myDreams/) app, built with **Playwright + TypeScript** using the **Page Object Model (POM)**.

Covers the full assignment spec:
- **Part 1 — Core UI Functional Tests**: `index.html`, `dreams-diary.html`, `dreams-total.html`
- **Part 2 — Bonus AI Validation**: OpenAI-based Good/Bad sentiment check against the table data
- HTML, Allure, and JUnit reporting

## Project Structure

```
dream-portal-qa/
├── pages/                  # Page Object Model
│   ├── BasePage.ts
│   ├── HomePage.ts
│   ├── DreamDiaryPage.ts
│   └── DreamsTotalPage.ts
├── tests/
│   ├── home.spec.ts            # loader, main content, "My Dreams" → 2 tabs
│   ├── dreamDiary.spec.ts      # 10 rows, valid types, all columns filled
│   ├── dreamsTotal.spec.ts     # summary stats + cross-page recurring check
│   └── aiValidation.spec.ts    # Bonus: AI sentiment vs table Dream Type
├── utils/
│   ├── testData.ts          # expected values (single source of truth)
│   └── aiClassifier.ts      # OpenAI wrapper for bonus validation
├── .github/workflows/playwright.yml   # CI pipeline
├── playwright.config.ts
├── package.json
└── .env.example
```

## Setup

```bash
npm install
npx playwright install --with-deps
cp .env.example .env
```

`.env` is optional for Part 1 — the suite defaults to the live site. It's required for Part 2 (AI validation):

```
OPENAI_API_KEY=sk-...
```

## Running tests

```bash
npm test                # run full suite, all browsers (chromium/firefox/webkit)
npm run test:headed     # watch it run in a browser window
npm run test:ui         # Playwright's interactive UI mode
npx playwright test tests/home.spec.ts --project=chromium   # single file/browser
```

## Reports

```bash
npm run report          # opens the Playwright HTML report
npm run test:allure      # re-runs with allure-playwright and builds the Allure report
npm run allure:open      # opens the generated Allure report
```

Both reports include screenshots, traces, and video on failure (`retain-on-failure` / `only-on-failure` in `playwright.config.ts`).

## Test coverage mapping

| Spec requirement | File |
|---|---|
| Loader appears/disappears (~3s) | `tests/home.spec.ts` |
| Main content + "My Dreams" button visible | `tests/home.spec.ts` |
| "My Dreams" opens 2 tabs (diary + total) | `tests/home.spec.ts` |
| Exactly 10 entries in diary | `tests/dreamDiary.spec.ts` |
| Dream type only Good/Bad | `tests/dreamDiary.spec.ts` |
| All 3 columns filled per row | `tests/dreamDiary.spec.ts` |
| Good=6, Bad=4, Total=10, Recurring=2 | `tests/dreamsTotal.spec.ts` |
| "Flying over mountains" / "Lost in maze" recurring | `tests/dreamsTotal.spec.ts` |
| Bonus: AI classification vs table | `tests/aiValidation.spec.ts` |

## Notes on selectors

Locators are written primarily against **roles and visible text** (`getByRole`, `getByText`, table semantics) rather than CSS classes/IDs, since those weren't inspectable ahead of time and text-based locators are generally more resilient to markup refactors. If you find any locator doesn't match the live DOM exactly (e.g. the loader's exact wording, or the "My Dreams" element being a `<div>` with a click handler instead of a real `<button>`/`<a>`), the only place to fix it is the relevant getter in `pages/*.ts` — no test files need to change. Recommend running `npx playwright codegen https://arjitnigam.github.io/myDreams/` once to confirm/tighten selectors before your first full run.

## CI

`.github/workflows/playwright.yml` runs the full suite on push/PR to `main`, uploads the HTML + Allure reports as artifacts. Add `OPENAI_API_KEY` as a repo secret to also run the bonus AI suite in CI (otherwise it auto-skips).

## Submission checklist (per assignment)

- [x] Playwright (TS) with POM
- [x] Playwright's built-in `expect` assertions
- [x] HTML report (built-in) + Allure report (`allure-playwright`)
- [x] Bonus: AI-based dream classification (OpenAI)
- [ ] Push to a **private** GitHub repo
- [ ] Share access with `qawingify`
- [ ] Add test screenshots to repo (auto-captured on failure under `test-results/`; add a couple of passing-run screenshots manually if you want visual proof)
