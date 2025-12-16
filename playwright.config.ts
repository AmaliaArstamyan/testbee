import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests', // где находятся все тесты
  use: {
    baseURL: 'https://dev.beegraphy.com', // удобно для page.goto('/')
    headless: false, // можно включить/выключить отображение браузера
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
  },
  projects: [
    // 🔹 Setup проект (логин, подготовка)
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts$/, // только setup файлы
    },
    // 🔹 Chromium проект для обычных тестов с сохранённой сессией
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: './user.json' },
      dependencies: ['setup'],        // запуск setup перед spec
      testMatch: ['**/*.spec.ts'] // все spec файлы в любом подкаталоге

    },
    // 🔹 Пример для Firefox (по желанию)
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'], storageState: './user.json' },
    //   dependencies: ['setup'],
    //   testMatch: /.*\.spec\.ts$/,
    // },
  ],
});
