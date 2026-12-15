const { defineConfig, devices } = require('@playwright/test');

const sizes = {
  desktop: { width: 1440, height: 900 },
  tablet: devices['iPad (gen 7)'].viewport,
  phone: devices['Pixel 7'].viewport,
};

module.exports = defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: ['chromium', 'firefox', 'webkit'].flatMap(browserName =>
    Object.entries(sizes).map(([size, viewport]) => ({
      name: `${browserName}-${size}`,
      use: { browserName, viewport, hasTouch: size !== 'desktop' },
    })),
  ),
  webServer: {
    command: 'python -m http.server 4173 --bind 127.0.0.1',
    url: 'http://127.0.0.1:4173',
  },
});
