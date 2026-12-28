import { expect, test, type Page } from "@playwright/test";

test.describe("Public demo defect signatures @known-defect", () => {
  test("Expand Testing identifies two broken images", async ({ page }) => {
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

    const details = await images.evaluateAll((items) =>
      items.map((item) => {
        if (!(item instanceof HTMLImageElement)) {
          throw new Error("Expected an image element");
        }
        return {
          alt: item.alt,
          path: new URL(item.currentSrc).pathname,
          width: item.naturalWidth,
        };
      }),
    );

    expect(details.slice(0, 2)).toEqual([
      { alt: "Image 1", path: "/asdf.jpg", width: 0 },
      { alt: "Image 2", path: "/hjkl.jpg", width: 0 },
    ]);
    expect(details[2].width).toBeGreaterThan(0);
    await test.info().attach("Image observations", {
      body: JSON.stringify(details, null, 2),
      contentType: "application/json",
    });
  });

  test("Expand Testing reports the documented JavaScript error", async ({
    page,
  }) => {
    const [error] = await Promise.all([
      page.waitForEvent("pageerror"),
      page.goto("https://practice.expandtesting.com/javascript-error", {
        waitUntil: "domcontentloaded",
      }),
    ]);

    expect(error.message).toBe(
      "Cannot read properties of undefined (reading 'xyz')",
    );
    await test.info().attach("Observed page error", {
      body: error.message,
      contentType: "text/plain",
    });
  });

  test("Sauce Demo problem account shows different catalog images", async ({
    page,
    browser,
  }) => {
    async function catalog(
      accountPage: Page,
      username: "standard_user" | "problem_user",
    ) {
      await accountPage.goto("https://www.saucedemo.com/");
      await accountPage.getByLabel("Username").fill(username);
      await accountPage.getByLabel("Password").fill("secret_sauce");
      await accountPage.getByRole("button", { name: "Login" }).click();
      await expect(
        accountPage.getByText("Products", { exact: true }),
      ).toBeVisible();
      const cards = accountPage.locator(".inventory_item");
      await expect(cards).toHaveCount(6);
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

      expect(problem.map((item) => item.name)).toEqual(
        standard.map((item) => item.name),
      );
      expect(standard.every((item) => item.image)).toBe(true);
      expect(new Set(standard.map((item) => item.image)).size).toBe(6);
      expect(new Set(problem.map((item) => item.image)).size).toBe(1);
      expect(
        problem.every((item, index) => item.image !== standard[index].image),
      ).toBe(true);
      await test.info().attach("Catalog image comparison", {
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
    } finally {
      await problemContext.close();
    }
  });
});
