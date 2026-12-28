// Draft associated with specs/toolshop.plan.md; its original agent run was not recorded.
import { test, expect } from "@playwright/test";

test("generated draft: shop home loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Practice Software Testing/i);
});
