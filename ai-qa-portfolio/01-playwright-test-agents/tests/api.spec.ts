import { test, expect } from "@playwright/test";
import { z } from "zod";

const api = "https://api.practicesoftwaretesting.com";

const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
});

const productListSchema = z.object({
  data: z.array(productSchema),
  current_page: z.number(),
});

test.describe("Toolshop API @api", () => {
  test("lists products and validates the response shape", async ({
    request,
  }) => {
    const response = await request.get(`${api}/products?page=1`);
    expect(response.ok()).toBeTruthy();
    productListSchema.parse(await response.json());
  });

  test("returns a product by id", async ({ request }) => {
    const list = await (await request.get(`${api}/products?page=1`)).json();
    const productId = list.data[0].id as string;
    const response = await request.get(`${api}/products/${productId}`);
    expect(response.ok()).toBeTruthy();
    productSchema.parse(await response.json());
  });

  test("negative: unknown product is not successful", async ({ request }) => {
    const response = await request.get(`${api}/products/not-a-real-product`);
    expect(response.status()).toBeGreaterThanOrEqual(400);
  });

  test("pagination page 2 is non-negative and valid", async ({ request }) => {
    const response = await request.get(`${api}/products?page=2`);
    expect(response.ok()).toBeTruthy();
    const body = productListSchema.parse(await response.json());
    expect(body.current_page).toBe(2);
  });

  test("boundary: page 0 returns an accepted status", async ({ request }) => {
    const response = await request.get(`${api}/products?page=0`);
    expect([200, 400, 422]).toContain(response.status());
  });

  test("boundary: very large page is non-success or empty", async ({
    request,
  }) => {
    const response = await request.get(`${api}/products?page=999999`);
    expect([200, 404, 422]).toContain(response.status());
    if (response.status() === 200) {
      expect(productListSchema.parse(await response.json()).data).toEqual([]);
    }
  });

  for (const page of ["-1", "abc", "1.5"]) {
    test(`invalid page parameter ${page} returns an accepted status @api`, async ({
      request,
    }) => {
      const response = await request.get(`${api}/products?page=${page}`);
      expect([200, 400, 422]).toContain(response.status());
    });
  }

  test("negative: unknown endpoint returns a client or server error", async ({
    request,
  }) => {
    const response = await request.get(`${api}/definitely-not-an-endpoint`);
    expect(response.status()).toBeGreaterThanOrEqual(400);
  });

  for (const id of [" ", "not-a-real-id"]) {
    test(`invalid product id '${id || "(empty)"}' is not accepted @api`, async ({
      request,
    }) => {
      const response = await request.get(
        `${api}/products/${encodeURIComponent(id)}`,
      );
      expect(response.status()).toBeGreaterThanOrEqual(400);
    });
  }
});
