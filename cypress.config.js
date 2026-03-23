const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'ikckjy',
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
