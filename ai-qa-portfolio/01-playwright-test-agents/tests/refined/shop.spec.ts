import { test, expect } from "../../fixtures/shop.fixture";

test.describe("Toolshop smoke @smoke", () => {
  test("opens the shop and searches for pliers", async ({ shop }) => {
    await shop.goto();
    await shop.search("pliers");
    await expect(
      shop.page.locator('[data-test="product-name"]').first(),
    ).toContainText(/pliers/i);
  });

  test("opens a product and reaches the add-to-cart control", async ({
    shop,
  }) => {
    await shop.goto();
    await shop.openFirstProduct();
    await expect(
      shop.page.getByRole("button", { name: "Add to cart" }),
    ).toBeVisible();
  });

  test("can add the first product to cart", async ({ shop }) => {
    await shop.goto();
    await shop.search("hammer");
    await shop.openFirstProduct();
    await shop.addToCart();
    await shop.openCart();
    await expect(
      shop.page.getByRole("table").getByRole("row", { name: /Hammer/i }),
    ).toBeVisible();
  });
});
