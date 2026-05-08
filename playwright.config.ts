import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: [['html', { open: 'always' }]],

  // ✅ FIX: timeout increase
  timeout: 30000,

  use: {
    screenshot: 'on',
    video: 'retain-on-failure',
    testIdAttribute: 'data-test-id',
    trace: 'on-first-retry',

    // ✅ Important timeouts
    navigationTimeout: 60000,
    actionTimeout: 10000,

    // 👇 debug ke liye use kar sakte ho
    // headless: false,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // 👇 abhi ke liye disable rakho (performance ke liye)
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
  ],
});