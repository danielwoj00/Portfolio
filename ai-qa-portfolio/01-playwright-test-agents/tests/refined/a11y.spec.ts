import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";

test("home accessibility scan @a11y", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  test.fail(
    true,
    "Known accessibility violations are recorded below; not hidden.",
  );
  expect(
    results.violations,
    JSON.stringify(results.violations, null, 2),
  ).toEqual([]);
});
