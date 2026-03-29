import { Page, Locator } from '@playwright/test';

export class SafeActions {
  constructor(private page: Page) {}

  private getLocator(selector: string | Locator): Locator {
    return typeof selector === 'string' ? this.page.locator(selector) : selector;
  }

  async click(selector: string | Locator, timeout = 10000) {
    const locator = this.getLocator(selector);
    await locator.waitFor({ state: 'attached', timeout });
    await locator.waitFor({ state: 'visible', timeout });
    await locator.click();
  }

  async fill(selector: string | Locator, text: string, timeout = 10000) {
    const locator = this.getLocator(selector);
    await locator.waitFor({ state: 'visible', timeout });
    await locator.fill(text);
  }

  async wait(selector: string | Locator, timeout = 10000) {
    await this.getLocator(selector).waitFor({ state: 'visible', timeout });
  }

  async check(selector: string | Locator, timeout = 10000) {
    const locator = this.getLocator(selector);
    await locator.waitFor({ state: 'visible', timeout });
    const isChecked = await locator.isChecked();
    if (!isChecked) {
      await locator.check();
    }
  }
}