import { test, expect } from "@playwright/test";

test("Buggy Cars exposes the known broken Twitter link @regression", async ({
  page,
}) => {
  await page.goto("https://buggy.justtestit.org/overall");
  await expect(page.locator('a[href*="twitter"]')).toHaveAttribute(
    "href",
    "https://www.twitter-broken.com/",
  );
});

test("The Internet exposes the two known broken images @regression", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/broken_images");
  const images = page.locator(".example img");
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
  const broken = await images.evaluateAll((items) =>
    items
      .filter(
        (item): item is HTMLImageElement =>
          item instanceof HTMLImageElement && item.naturalWidth === 0,
      )
      .map((item) => new URL(item.currentSrc).pathname),
  );
  expect(broken).toEqual(["/asdf.jpg", "/hjkl.jpg"]);
});

test("The Internet exposes the known JavaScript error @regression @known-defect", async ({
  page,
}) => {
  const [error] = await Promise.all([
    page.waitForEvent("pageerror"),
    page.goto("https://the-internet.herokuapp.com/javascript_error", {
      waitUntil: "domcontentloaded",
    }),
  ]);
  expect(error.message).toBe(
    "Cannot read properties of undefined (reading 'xyz')",
  );
});

test("The Internet detects the random typo when it appears @regression", async ({
  page,
}) => {
  await page.goto("https://the-internet.herokuapp.com/typos");
  const example = page.locator(".example");
  await expect(example).toBeVisible();
  const text = await example.innerText();
  test.skip(
    !text.includes("won,t"),
    "The random typo did not appear this run.",
  );
  await expect(example).toContainText("won,t");
});
