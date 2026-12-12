
import { test } from '@playwright/test';

import { ProductsApi } from '../../api/ProductsApi';

import { productSearchCases } from '../../test-data/productSearchData';

import { verifyProductSearch } from '../../utils/productAssertions';

// Generate a test for every search keyword
for (const { keyword } of productSearchCases) {

  test(`POST - Search Product: ${keyword}`, async ({ request }) => {

    // Initialize API client
    const productsApi = new ProductsApi(request);

    // Send POST request
    const response = await productsApi.searchProducts(keyword);

    // Validate response using reusable helper
    await verifyProductSearch(response, keyword);

  });

}
