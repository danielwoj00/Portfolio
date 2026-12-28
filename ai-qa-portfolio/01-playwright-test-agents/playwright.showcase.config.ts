import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

export default defineConfig(base, {
  testDir: ".",
  testMatch: ["**/tests/**/*.spec.ts", "**/defect-demo/*.spec.ts"],
  outputDir: "showcase-run/test-results",
  retries: 0,
  reporter: [
    ["html", { open: "always", outputFolder: "reports/latest" }],
    ["list"],
  ],
  use: {
    trace: "off",
    screenshot: "only-on-failure",
  },
});
