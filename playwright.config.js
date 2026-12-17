
// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Lokacija naših testova
  testDir: './testiranje/tests',

  // Testovi se izvršavaju redom
  fullyParallel: false,

  // Prikaz rezultata testiranja
  reporter: 'html',

  // Podešavanja browsera
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  // Za početak koristimo samo Chromium
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
