import { expect, type Locator, type Page } from "@playwright/test";

export async function expectProductNamesAscending(page: Page) {
  await expect(async () => {
    const names = (
      await page.locator('[data-test="product-name"]').allTextContents()
    ).map((name) => name.trim());
    expect(names.length).toBeGreaterThan(0);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  }).toPass({ timeout: 5000 });
}

export class ShopPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder("Search");
    this.cartLink = page.getByRole("link", { name: /cart/i });
  }

  async goto() {
    await this.page.goto("/");
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.page.getByRole("button", { name: "Search" }).click();
    await expect(
      this.page.locator('[data-test="product-name"]').first(),
    ).toContainText(new RegExp(term, "i"));
  }

  async openFirstProduct() {
    await this.page.locator('[data-test="product-name"]').first().click();
  }

  async addToCart() {
    await this.page.getByRole("button", { name: "Add to cart" }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async expectProductVisible(name: string) {
    await expect(
      this.page
        .locator('[data-test="product-name"]', { hasText: name })
        .first(),
    ).toBeVisible();
  }
}
