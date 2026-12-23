// Testerna kör den hopsatta sidan i _site/, alltså samma fil som publiceras.
// ADRESS=https://... testar en sida som redan ligger ute.
const {defineConfig, devices} = require('@playwright/test');
const ute = process.env.ADRESS;

module.exports = defineConfig({
  testDir: 'tests',
  timeout: 120_000,
  expect: {timeout: 30_000},
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // färre åt gången på den riktiga sidan, så att GitHub Pages inte bromsar (429)
  workers: ute ? 2 : process.platform === 'darwin' ? 3 : 4,
  reporter: process.env.CI ? [['list'], ['github'], ['html', {open: 'never'}]] : 'list',
  use: {
    baseURL: ute || 'http://localhost:8767/',
    actionTimeout: 30_000,
    // Service workern hämtar alla ljudfiler vid varje nytt besök. På den riktiga sidan får bara offline-testet göra det.
    serviceWorkers: ute ? 'block' : 'allow',
    screenshot: 'only-on-failure',
    trace: process.env.CI ? 'on-first-retry' : 'off',
  },
  projects: [
    {name: 'android', use: {...devices['Galaxy S8'], launchOptions: {args: ['--autoplay-policy=no-user-gesture-required']}}},
    // WebKit är Safaris motor. Det är inte en riktig iPhone, men det närmaste som går att köra automatiskt.
    {name: 'iphone', use: {...devices['iPhone 13']}},
  ],
  webServer: ute ? undefined : {
    command: 'bash tools/samla.sh && python3 -m http.server 8767 -d _site',
    url: 'http://localhost:8767/',
    reuseExistingServer: false,
    stdout: 'ignore',
    stderr: 'ignore',
  },
});
