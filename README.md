# Playwright + TypeScript Practice Suite

Practice test automation project — **December 2026**.

This is a practice project, built to learn Playwright with TypeScript.
It is **not** job experience. It tests the public SauceDemo demo site
(https://www.saucedemo.com/), which exists for exactly this purpose:
standard test accounts, no signup, no real data.

**What it does NOT claim:** 5 years of Playwright, AI-driven testing,
or any production Playwright work. Those are not true, and they are
not claimed here or on the resume.

## What it covers — 12 tests

| File | Tests | Covers |
|---|---|---|
| `tests/login.spec.ts` | 4 | Valid login, locked-out user, wrong password, empty login |
| `tests/cart.spec.ts` | 3 | Add to cart + badge, add two / remove one, sort by price low-to-high |
| `tests/checkout.spec.ts` | 3 | Data-driven checkout end-to-end (2 users, 3 cart combinations). The `problem_user` case is an expected failure (`test.fail()`): SauceDemo deliberately breaks that account — text typed into Last Name lands in First Name, so checkout is blocked with "Error: Last Name is required". The test asserts the correct behaviour and runs every time; it counts as passing while the bug exists |
| `tests/api.spec.ts` | 2 | API checks with Playwright `request`: SauceDemo returns 200, JSONPlaceholder user API returns the expected user |

Page Objects live in `pages/` (`LoginPage`, `InventoryPage`, `CartPage`,
`CheckoutPage`). Tests are in `tests/`. CI runs on every push via
GitHub Actions (`.github/workflows/playwright.yml`), Chromium only.

## How to run it (your own computer)

1. Install **Node.js LTS** (v20 or newer) from https://nodejs.org/
   and **VS Code** from https://code.visualstudio.com/
2. Open a terminal in this folder and run:
   ```bash
   npm install
   npx playwright install chromium
   ```
3. Run the tests:
   ```bash
   npm test
   ```
   Other useful commands: `npm run test:headed` (watch the browser),
   `npm run test:ui` (Playwright's UI mode), `npm run report`
   (open the last HTML report).

## Honest resume line — use ONLY after the suite is done and green

> Playwright + TypeScript — practice test suite, GitHub, Dec 2026 (12 UI/API tests, CI via GitHub Actions)

Put it under a "Recent practice project — 2026" heading, **not** under
employment. Do not change the test count — it is 12, counted from the
files above. Do not add "years of Playwright" anywhere.

## Stack

- Playwright + TypeScript, Chromium only
- Node.js 24, npm
- GitHub Actions CI (Ubuntu, Node 24)
