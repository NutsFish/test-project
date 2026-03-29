import { Page, Locator } from '@playwright/test';
import { SafeActions } from '../utils/SafeActions';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  private safe: SafeActions;

  constructor(page: Page) {
    this.page = page;
    this.safe = new SafeActions(page);
    
    // CSS locator
    this.emailInput = page.locator('input[name="email"]'); 
    // XPath locator  
    this.passwordInput = page.locator('//input[@name="password"]');    
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(email: string, password: string) {
    await this.safe.fill(this.emailInput, email);
    await this.safe.fill(this.passwordInput, password);
    await this.safe.click(this.loginButton);
  }
}