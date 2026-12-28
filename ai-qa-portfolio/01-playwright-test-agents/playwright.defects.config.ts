import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./defect-demo",
  outputDir: "./defect-demo/test-results",
  workers: 1,
  retries: 0,
  reporter: [
    ["html", { open: "always", outputFolder: "defect-demo/playwright-report" }],
    ["list"],
  ],
  use: {
    ...devices["Desktop Chrome"],
    screenshot: "only-on-failure",
  },
});
