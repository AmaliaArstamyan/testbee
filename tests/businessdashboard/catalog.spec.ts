// tests/Workspace/catalog.spec.ts
import { test, expect } from '@playwright/test';

test.use({ storageState: 'user.json' });

test('Open Catalog from workspace', async ({ page }) => {
  // 1️⃣ Open home (session already logged in)
  await page.goto('https://dev.beegraphy.com/');

  // 2️⃣ Enter workspace
  await page.getByRole('link', { name: 'Editor', exact: true }).click();

  // 3️⃣ Wait until workspace UI is ready
  await page.waitForSelector('button:has-text("Catalog")');

  // 4️⃣ Open Catalog
  await page.getByRole('button', { name: 'Catalog' }).click();

  // 5️⃣ Assert Catalog page
  await expect(
    page.getByRole('heading', { name: 'Catalog' })
  ).toBeVisible();
});
