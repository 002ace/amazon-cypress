const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.amazon.com",
    defaultCommandTimeout: 10000,
    setupNodeEvents(on, config) {},
  },
});