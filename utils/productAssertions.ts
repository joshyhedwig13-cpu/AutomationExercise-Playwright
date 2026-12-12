
import { expect, type APIResponse } from '@playwright/test';

// Define the expected product structure
interface Product {
  name: string;
  price: string;
  category?: {
    category?: string;
  };
}

// Define the expected API response structure
interface ProductSearchResponse {
  responseCode: number;
  products: Product[];
}

// Reusable validation function
export async function verifyProductSearch(
  response: APIResponse,
  keyword: string
) {

  // Verify HTTP status
  expect(response.status()).toBe(200);

  // Parse JSON response
  const body = await response.json() as ProductSearchResponse;

  // Verify response structure
  expect(body.responseCode).toBe(200);
  expect(Array.isArray(body.products)).toBe(true);
  expect(body.products.length).toBeGreaterThan(0);

  // Verify each product contains expected fields
  for (const product of body.products) {
    expect(product.name).toEqual(expect.any(String));
    expect(product.price).toEqual(expect.any(String));
  }

  // Verify at least one relevant product exists
  const hasMatch = body.products.some(product => {

    const searchableText = [
      product.name,
      product.category?.category ?? ''
    ].join(' ').toLowerCase();

    return searchableText.includes(keyword.toLowerCase());

  });

  expect(hasMatch).toBe(true);

  console.log(`Search for "${keyword}" passed!`);
  console.log(`Total Products: ${body.products.length}`);

}
