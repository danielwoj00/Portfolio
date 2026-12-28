import { test, expect } from "@playwright/test";
import { expectProductNamesAscending } from "../../pages/shop.page";

// Evidence report: ../../../02-dogfood-exploratory/reports/toolshop-bugged-2026-12-28/report.md

const bugged = (process.env.BASE_URL ?? "").includes("with-bugs");

test.describe("Known Toolshop bug regression checks @regression", () => {
  test("eco-friendly filter excludes the default first product", async ({
    page,
  }) => {
    test.fail(
      bugged,
      "Known bug: the eco-friendly filter returns a default product set.",
    );

    await page.goto("/");
    await page
      .getByRole("checkbox", { name: "Show only eco-friendly products" })
      .check();
    await expect(
      page.locator('[data-test="product-name"]').first(),
    ).not.toContainText("Combination Pliers");
  });

  test("name A-Z sort must order product names ascending", async ({ page }) => {
    test.fail(bugged, "Known bug: name A-Z sort is reversed.");

    await page.goto("/");
    await page.getByRole("combobox").selectOption({ label: "Name (A - Z)" });
    await expectProductNamesAscending(page);
  });

  test("navigation and sort labels must use the correct text", async ({
    page,
  }) => {
    test.fail(
      bugged,
      "Known bug: navigation and heading copy contains typo variants.",
    );

    await page.goto("/");
    await expect(page.getByText("Contakt", { exact: true })).toHaveCount(0);
    await expect(page.getByText("Sorth", { exact: false })).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Serch", exact: true }),
    ).toHaveCount(0);
  });
});
