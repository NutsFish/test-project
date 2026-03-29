import { Page, Locator } from '@playwright/test';
import { SafeActions } from '../utils/SafeActions';

export class ProductCard {
  readonly quantity: Locator;
  readonly addToCart: Locator;
  readonly comboboxSize: Locator;
  readonly fullPrice: Locator;
  readonly altPrice: Locator;
  private safe: SafeActions;

  constructor(private page: Page) {
    this.safe = new SafeActions(page);

    // Locators
    this.quantity = page.getByRole('spinbutton');
    this.addToCart = page.getByRole('button', { name: 'Add To Cart' });
    this.comboboxSize = page.getByRole('combobox');
    this.fullPrice = page.locator('#box-product').getByText('$');
    this.altPrice = page.locator('//*[@id="box-product"]/div[2]/div[2]/div[2]/strong')
  }

  async selectQuantityProductAndAddToCart(quant: number, discount: boolean) {
    await this.safe.fill(this.quantity, String(quant));
    const fullPriceCount = await this.fullPrice.count();
    let priceText: string | null;
    let price: number | null;
    if (discount) {
      priceText = await this.altPrice.textContent();
      price = parseFloat(priceText?.replace('$', '') || '0');
    } else {
      priceText = await this.fullPrice.textContent();
      price = parseFloat(priceText?.replace('$', '') || '0');
    }
    const total = quant * price;
    const comboboxCount = await this.comboboxSize.count();
    if (comboboxCount > 0) {
      await this.comboboxSize.selectOption('Small');
    }
    await this.safe.click(this.addToCart);

    return {
      price: String(price),
      quantity: String(quant),
      total: String(total),
    };
  }


}