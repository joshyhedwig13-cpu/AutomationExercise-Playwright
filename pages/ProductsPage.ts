import {type Page, type Locator} from '@playwright/test';
export class ProductsPage {
    readonly productsLink: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly searchedProductsHeading: Locator;
    readonly productNames: Locator;

    constructor(private readonly page: Page){
        this.productsLink = page.getByRole('link', {
            name: 'Products'
        });

        this.searchInput = page.locator('#search_product');

        this.searchButton = page.locator('#submit_search');

        this.searchedProductsHeading = page.getByRole(
            'heading',
            {name: 'Searched Products'}
        );

        this.productNames = page.locator('.productinfo p');
    }

    
async openProducts() {
  await this.page.goto('https://automationexercise.com/products');
}


    async searchProduct(keyword: string){

        await this.searchInput.fill(keyword);

        await this.searchButton.click();
    }

}