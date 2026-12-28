import { test, expect } from "../../fixtures/shop.fixture";
import { expectProductNamesAscending } from "../../pages/shop.page";

const searchTerms = ["pliers", "hammer", "saw", "drill", "sander"];

for (const term of searchTerms) {
  test(`search data-driven: ${term} @smoke @regression`, async ({ shop }) => {
    await shop.goto();
    await shop.search(term);
    await expect(
      shop.page.locator('[data-test="product-name"]').first(),
    ).toContainText(new RegExp(term, "i"));
  });
}

test("category filter Pliers narrows the product set @regression", async ({
  shop,
}) => {
  await shop.goto();
  await shop.page.getByRole("checkbox", { name: "Pliers" }).check();
  await expect(shop.page.locator('[data-test="product-name"]')).not.toHaveCount(
    0,
  );
  await expect(
    shop.page.locator('[data-test="product-name"]').first(),
  ).toContainText(/pliers/i);
});

test("sort name ascending orders displayed products @regression", async ({
  shop,
}) => {
  await shop.goto();
  await shop.page.getByRole("combobox").selectOption({ label: "Name (A - Z)" });
  await expectProductNamesAscending(shop.page);
});

test("cart quantity edge: changing quantity to 3 @regression @quarantine", async ({
  shop,
}) => {
  test.skip(
    process.env.RUN_QUARANTINE !== "1",
    "Quarantined after a cart-link timeout; set RUN_QUARANTINE=1 to investigate.",
  );
  await shop.goto();
  await shop.search("hammer");
  await shop.openFirstProduct();
  await shop.addToCart();
  await shop.openCart();
  const quantity = shop.page.getByRole("spinbutton").first();
  await quantity.fill("3");
  await quantity.press("Tab");
  await expect(quantity).toHaveValue("3");
});

test("negative login rejects invalid credentials @regression", async ({
  shop,
}) => {
  await shop.page.goto("/auth/login");
  await shop.page.locator('[data-test="email"]').fill("invalid@example.com");
  await shop.page.locator('[data-test="password"]').fill("invalid-password");
  await shop.page.locator('[data-test="login-submit"]').click();
  await expect(shop.page.getByText(/Invalid email or password/i)).toBeVisible();
});

test("product detail exposes name, price and add control @smoke", async ({
  shop,
}) => {
  await shop.goto();
  await shop.openFirstProduct();
  await expect(shop.page.locator('[data-test="product-name"]')).toContainText(
    /pliers/i,
  );
  await expect(shop.page.locator('[data-test="unit-price"]')).toContainText(
    /\d/,
  );
  await expect(
    shop.page.getByRole("button", { name: "Add to cart" }),
  ).toBeVisible();
});
