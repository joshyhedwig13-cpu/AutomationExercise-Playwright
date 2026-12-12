
import { test, expect } from '../fixtures/products.fixture';

const searchKeywords = [
  'Blue Top',
  'Winter Top',
  'Summer White Top'
];

for (const keyword of searchKeywords) {

  test(`Search Product - ${keyword}`, async ({
    page,
    productsPage
  }) => {

    // Verify Products page
    await expect(page).toHaveURL(/\/products$/);

    // Search using the fixture's Page Object
    await productsPage.searchProduct(keyword);

    // Verify search heading
    await expect(
      productsPage.searchedProductsHeading
    ).toBeVisible();

    // Verify at least one result exists
    await expect(
      productsPage.productNames.first()
    ).toBeVisible();

    // Get all product names
    const productNames =
      await productsPage.productNames.allTextContents();

    // Verify each product matches the keyword
    for (const name of productNames) {
      expect(name.toLowerCase())
        .toContain(keyword.toLowerCase());
    }

  });

}
