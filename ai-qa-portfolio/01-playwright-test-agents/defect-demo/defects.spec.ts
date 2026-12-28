import { expect, test, type Page } from "@playwright/test";

test("Expand Testing: all example images should load", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/broken-images");
  const images = page.getByRole("img", { name: /^Image [123]$/ });
  await expect(images).toHaveCount(3);
  await expect
    .poll(() =>
      images.evaluateAll((items) =>
        items.every(
          (item) => item instanceof HTMLImageElement && item.complete,
        ),
      ),
    )
    .toBe(true);

  const brokenImages = await images.evaluateAll((items) =>
    items
      .filter(
        (item): item is HTMLImageElement =>
          item instanceof HTMLImageElement && item.naturalWidth === 0,
      )
      .map((item) => ({ alt: item.alt, src: item.currentSrc })),
  );
  await test.info().attach("Broken images", {
    body: JSON.stringify(brokenImages, null, 2),
    contentType: "application/json",
  });
  expect(brokenImages, "All example images should load successfully").toEqual(
    [],
  );
});

for (const [site, url] of [
  ["Expand Testing", "https://practice.expandtesting.com/javascript-error"],
  ["The Internet", "https://the-internet.herokuapp.com/javascript_error"],
] as const) {
  test(`${site}: page should not throw a JavaScript error`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(url);
    await expect(page.locator("body")).toBeVisible();
    await test.info().attach("Page errors", {
      body: JSON.stringify(errors, null, 2),
      contentType: "application/json",
    });
    expect(
      errors,
      "Page should load without uncaught JavaScript errors",
    ).toEqual([]);
  });
}

test("Sauce Demo: problem account should show correct product images", async ({
  page,
  browser,
}) => {
  async function catalog(accountPage: Page, username: string) {
    await accountPage.goto("https://www.saucedemo.com/");
    await accountPage.getByLabel("Username").fill(username);
    await accountPage.getByLabel("Password").fill("secret_sauce");
    await accountPage.getByRole("button", { name: "Login" }).click();
    const cards = accountPage.locator(".inventory_item");
    await expect(cards).toHaveCount(6);
    await expect
      .poll(() =>
        cards
          .locator("img")
          .evaluateAll((images) =>
            images.every(
              (image) =>
                image instanceof HTMLImageElement &&
                image.complete &&
                image.naturalWidth > 0,
            ),
          ),
      )
      .toBe(true);
    return cards.evaluateAll((items) =>
      items.map((item) => ({
        name: item.querySelector(".inventory_item_name")?.textContent?.trim(),
        image: item.querySelector("img")?.getAttribute("src"),
      })),
    );
  }

  const standard = await catalog(page, "standard_user");
  const problemContext = await browser.newContext();
  try {
    const problemPage = await problemContext.newPage();
    const problem = await catalog(problemPage, "problem_user");
    await test.info().attach("Catalog comparison", {
      body: JSON.stringify({ standard, problem }, null, 2),
      contentType: "application/json",
    });
    await test.info().attach("Standard account catalog", {
      body: await page.screenshot(),
      contentType: "image/png",
    });
    await test.info().attach("Problem account catalog", {
      body: await problemPage.screenshot(),
      contentType: "image/png",
    });
    expect(
      problem,
      "Both accounts should show the same product images",
    ).toEqual(standard);
  } finally {
    await problemContext.close();
  }
});
