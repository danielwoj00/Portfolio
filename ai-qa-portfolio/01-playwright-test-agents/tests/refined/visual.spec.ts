import { test, expect } from "@playwright/test";

test("stable home heading visual snapshot @visual", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Practice Software Testing - Toolshop" }),
  ).toHaveScreenshot("toolshop-heading.png", {
    animations: "disabled",
  });
});
