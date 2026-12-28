import { test as base } from "@playwright/test";
import { ShopPage } from "../pages/shop.page";

export const test = base.extend<{ shop: ShopPage }>({
  shop: async ({ page }, use) => {
    await use(new ShopPage(page));
  },
});

export { expect } from "@playwright/test";
