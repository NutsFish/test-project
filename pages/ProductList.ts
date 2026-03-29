import { Page, Locator } from '@playwright/test';
import { SafeActions } from '../utils/SafeActions';

export class ProductList {
  readonly productWithoutDiscount: Locator;
  readonly productWithDiscount: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly home: Locator;
  readonly recentlyViewed: Locator;
  private safe: SafeActions;

  constructor(private page: Page) {
    this.safe = new SafeActions(page);
    
    // CSS locator
    this.productWithoutDiscount = page.locator('#box-most-popular').getByRole('link', { name: 'Blue Duck Blue Duck ACME Corp. $' });
    this.productWithDiscount = page.getByRole('link', { name: 'Yellow Duck Sale Yellow Duck' }).first()
    this.quantityInput = page.locator('input[name="quantity"]');
    this.addToCartButton = page.locator('button[name="add_cart_product"]');
    this.home = page.locator('//*[@id="site-menu"]/ul/li[1]/a/i')
    this.recentlyViewed = page.locator('#box-recently-viewed-products')
  }

  async selectProductWithoutDiscount() {
    await this.safe.click(this.productWithoutDiscount);
  }

  async selectProductWithDiscount() {
    await this.safe.click(this.productWithDiscount);
  }

    async clickToHome() {
  await this.safe.click(this.home)
}


}