
import { test, expect } from '@playwright/test';
import { ProductsApi } from '../../api/ProductsApi';

// ========================================
// TEST 1: GET - Retrieve All Products
// ========================================

test('GET - Verify All Products API', async ({ request }) => {

  // Step 1: Initialize reusable API class
  const productsApi = new ProductsApi(request);

  // Step 2: Send GET request
  const response = await productsApi.getAllProducts();

  // Step 3: Display HTTP response details
  console.log('\n===== GET API RESPONSE =====');
  console.log('Request URL:', response.url());
  console.log('HTTP Status:', response.status());
  console.log('Status Text:', response.statusText());
  console.log('Content Type:', response.headers()['content-type']);

  // Step 4: Parse response body
  const body = await response.json();

  console.log('\n===== RESPONSE BODY =====');
  console.log(JSON.stringify(body, null, 2));

  console.log('\n===== PRODUCT SUMMARY =====');
  console.log('Response Code:', body.responseCode);
  console.log('Total Products:', body.products?.length);

  // Step 5: Validate response
  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(Array.isArray(body.products)).toBe(true);
  expect(body.products.length).toBeGreaterThan(0);

  // Step 6: Verify Blue Top exists
  expect(body.products).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        name: 'Blue Top'
      })
    ])
  );

  console.log('\nGET Products API validated successfully!');

});


// ========================================
// TEST 2: POST - Search Product
// ========================================

test('POST - Search Product API', async ({ request }) => {

  // Step 1: Initialize reusable API class
  const productsApi = new ProductsApi(request);

  const keyword = 'top';

  // Step 2: Send POST request
  const response = await productsApi.searchProducts(keyword);

  // Step 3: Display request and response details
  console.log('\n===== POST API REQUEST =====');
  console.log('Method: POST');
  console.log('Request URL:', response.url());
  console.log('Search Keyword:', keyword);

  console.log('\n===== POST API RESPONSE =====');
  console.log('HTTP Status:', response.status());
  console.log('Status Text:', response.statusText());

  // Step 4: Parse JSON response
  const body = await response.json();

  console.log('\n===== RESPONSE BODY =====');
  console.log(JSON.stringify(body, null, 2));

  console.log('\n===== SEARCH SUMMARY =====');
  console.log('Response Code:', body.responseCode);
  console.log('Total Products:', body.products?.length);

  // Step 5: Validate successful response
  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(Array.isArray(body.products)).toBe(true);
  expect(body.products.length).toBeGreaterThan(0);

  // Step 6: Verify at least one relevant result
  const hasMatch = body.products.some(
    (product: {
      name: string;
      category?: { category?: string };
    }) => {

      const searchableText = [
        product.name,
        product.category?.category ?? ''
      ].join(' ').toLowerCase();

      return searchableText.includes(keyword.toLowerCase());
    }
  );

  expect(hasMatch).toBe(true);

  console.log('\nPOST Product Search API validated successfully!');

});


// ========================================
// TEST 3: NEGATIVE POST - Missing Parameter
// ========================================

test('POST - Search Product Without Parameter', async ({ request }) => {

  // Step 1: Define the API endpoint
  const url = 'https://automationexercise.com/api/searchProduct';

  // Step 2: Send POST request without required parameter

const productsApi = new ProductsApi(request);

const response =
  await productsApi.searchProductsWithoutParameter();


  // Step 3: Display request details
  console.log('\n===== NEGATIVE API REQUEST =====');
  console.log('Method: POST');
  console.log('Request URL:', url);
  console.log('Request Body: Empty');

  // Step 4: Display HTTP response details
  console.log('\n===== NEGATIVE API RESPONSE =====');
  console.log('HTTP Status:', response.status());
  console.log('Status Text:', response.statusText());

  // Step 5: Parse JSON response
  const body = await response.json();

  console.log('\n===== RESPONSE BODY =====');
  console.log(JSON.stringify(body, null, 2));

  // Step 6: Validate the documented application error
  expect(response.status()).toBe(200);
  expect(body.responseCode).toBe(400);

  expect(body.message).toContain(
    'search_product parameter is missing'
  );

  console.log('\nNegative POST API Test validated successfully!');

});
