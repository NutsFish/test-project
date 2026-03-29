import { test, expect } from '@playwright/test';
import { ProductList } from '../pages/ProductList.ts';
import { ProductCard } from '../pages/ProductCard.ts';
import { Cart } from '../pages/Cart.ts';
import { LoginPage } from '../pages/LoginForm';

test.describe('unauth flow', () => {

  test('Order without login', async ({ page }) => {  
    const productList = new ProductList(page);
    const productCard = new ProductCard(page);
    const cart = new Cart(page);
    const login = new LoginPage(page);
    
    // First product
    await login.goto();
    await productList.selectProductWithoutDiscount();
    await expect(page.getByRole('heading', { name: 'Blue Duck' })).toBeVisible();

    const productData = await productCard.selectQuantityProductAndAddToCart(1);
    const cartLink = page.getByRole('link', { name: /Cart: \d+ item\(s\)/ });
    await expect(cartLink).toContainText(/1 item\(s\)/);

    // Back to home
    await productList.clickToHome();

    // Second product
    await productList.selectProductWithDiscount();
    await expect(page.getByRole('heading', { name: 'Yellow Duck' })).toBeVisible();

    const productDataSecond = await productCard.selectQuantityProductAndAddToCart(1, true);
    await expect(cartLink).toContainText(/2 item\(s\)/);

    // Verify total amount
    await cart.goToCart();
    await expect(page).toHaveURL(/\/checkout$/);

    const sumProd = String(Number(productData.total) + Number(productDataSecond.total));
    await expect(page.getByRole('strong').filter({ hasText: '$' })).toContainText(`$${sumProd}`);

    // Recently viewed products block
    await productList.clickToHome();
    await expect(productList.recentlyViewed.locator('a[href*="blue-duck"]')).toBeVisible();
    await expect(productList.recentlyViewed.locator('a[href*="yellow-duck"]')).toBeVisible();
  });

  test('Invalid login shows error message', async ({ page }) => {  
    const login = new LoginPage(page);

    await login.goto();
    await login.login('wrong@test.com', 'wrongpassword');

    // Ensure success message is not visible
    await expect(page.getByText('You are now logged in as test')).not.toBeVisible();

    // Error message block
    const errorMessage = page.locator('.notice.errors');
    await expect(errorMessage).toBeVisible();

    // Validate error text
    await expect(errorMessage).toContainText(/wrong|incorrect|invalid|password/i);

    // Validate that background color is red-ish (simple and stable check)
    const bg = await errorMessage.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(bg.startsWith('rgb(2')).toBeTruthy();
  });

});
