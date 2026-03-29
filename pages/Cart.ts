import { Page, Locator } from '@playwright/test';
import { SafeActions } from '../utils/SafeActions';

export class Cart {
  readonly cart: Locator;
  readonly confirmOrder: Locator;
  private safe: SafeActions;

  constructor(private page: Page) {
    this.safe = new SafeActions(page);
    
    // Locators
    this.cart = page.getByRole('link', { name: 'Checkout »' });
    this.confirmOrder = page.getByRole('button', { name: 'Confirm Order' })

  }


async goToCart() {
    await this.safe.click(this.cart);
}

async clickToConfirmOrder() {
    await this.safe.click(this.confirmOrder)
}



}