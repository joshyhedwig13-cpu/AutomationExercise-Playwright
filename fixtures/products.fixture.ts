
import { test as base, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

type ProductFixtures = {
  productsPage: ProductsPage;
};

export const test = base.extend<ProductFixtures>({

  productsPage: async ({ page }, use) => {

    const productsPage = new ProductsPage(page);

    // Navigate directly to Products page
    await productsPage.openProducts();

    // Verify the search field is available
    await expect(productsPage.searchInput).toBeVisible();

    // Provide Page Object to the test
    await use(productsPage);

  },

});

export { expect };
