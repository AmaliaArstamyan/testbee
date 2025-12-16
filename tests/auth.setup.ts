import { test } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

test('automated login to save session', async ({ page }) => {
  const email = process.env.GOOGLE_EMAIL;
  const password = process.env.GOOGLE_PASSWORD;

  if (!email || !password) {
    throw new Error('Missing GOOGLE_EMAIL or GOOGLE_PASSWORD in .env');
  }

  // Open login page
  await page.goto('https://dev.beegraphy.com/login');

  // Fill login form
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password').fill(password);

  // Click Sign In and wait for workspace URL
  await Promise.all([
    page.waitForURL('**', { timeout: 30000 }),
    page.getByRole('button', { name: /sign in/i }).click(),
  ]);

  // Save session
  await page.context().storageState({ path: './user.json' });
  console.log('✅ Session saved in user.json');
}, ); // disable timeout
