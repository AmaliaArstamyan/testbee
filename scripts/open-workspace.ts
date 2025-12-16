import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ storageState: './user.json' });
  const page = await context.newPage();
  await page.goto('https://dev.beegraphy.com/workspace');
  console.log('✅ Browser opened with logged-in session.');
})();
