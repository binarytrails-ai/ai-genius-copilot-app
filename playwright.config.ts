import { defineConfig, devices } from '@playwright/test';

// End-to-end tests run against their own API and Vite servers on spare ports, so they
// don't clash with `npm run dev` (3000/5173) or Aspire. The API uses an in-memory
// SQLite database, so test orders never land in src/api/data/zava-brew.db.
const API_PORT = 3100;
const WEB_PORT = 5180;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${WEB_PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'npm run start -w src/api',
      url: `http://localhost:${API_PORT}/api/health`,
      env: { PORT: String(API_PORT), SQLITE_DATASOURCE: ':memory:' },
      reuseExistingServer: !process.env.CI,
    },
    {
      // --bypass-lock: Vite refuses a second dev server per project otherwise.
      command: `npm run dev -w src/client -- --port ${WEB_PORT} --strictPort --bypass-lock`,
      url: `http://localhost:${WEB_PORT}`,
      env: { API_URL: `http://localhost:${API_PORT}`, BROWSER: 'none' },
      reuseExistingServer: !process.env.CI,
    },
  ],
});
