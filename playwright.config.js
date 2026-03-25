// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    reporter: 'html',
    use: {
        baseURL: 'http://localhost:3000',
        screenshot: 'on',
        trace: 'on-first-retry',
    },
});
