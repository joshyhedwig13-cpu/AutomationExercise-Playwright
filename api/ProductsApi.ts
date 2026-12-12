
import { type APIRequestContext } from '@playwright/test';

export class ProductsApi {

  private readonly baseUrl = 'https://automationexercise.com';

  constructor(private readonly request: APIRequestContext) {}

  // GET - Retrieve all products
  async getAllProducts() {
    return await this.request.get(
      `${this.baseUrl}/api/productsList`
    );
  }

  // POST - Search products
  async searchProducts(keyword: string) {
    return await this.request.post(
      `${this.baseUrl}/api/searchProduct`,
      {
        form: {
          search_product: keyword
        }
      }
    );
  }

  // NEGATIVE POST - Missing required parameter
  async searchProductsWithoutParameter() {
    return await this.request.post(
      `${this.baseUrl}/api/searchProduct`,
      {
        form: {}
      }
    );
  }

}
