import { test, expect } from '../fixtures/auth.ts';  
import { ProductList } from '../pages/ProductList.ts';
import { ProductCard } from '../pages/ProductCard.ts';
import {Cart} from '../pages/Cart.ts'

test.describe('auth flow ', () => {
  test('Order a product without discount', async ({ page }) => {  
    const productList = new ProductList(page);
    const productCard = new ProductCard(page);
    const cart = new Cart(page);
    
    //Select One Product
    await productList.selectProductWithoutDiscount()
    await expect(page.getByRole('heading', { name: 'Blue Duck' })).toBeVisible()
    
    // Added 3 instances of the product
    const productData = await productCard.selectQuantityProductAndAddToCart(3)
    const cartLink = page.getByRole('link', { name: /Cart: \d+ item\(s\)/ });
    await expect(cartLink).toContainText(/3 item\(s\)/);

    //Verify that product quantity and price match the expected values
    await cart.goToCart()
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByRole('cell', { name: productData.quantity, exact: true })).toBeVisible()
    await expect(page.getByRole('cell', { name: `$${productData.price}.00`, exact: true})).toBeVisible()
    await expect(page.getByRole('strong').filter({ hasText: '$' })).toContainText(`$${productData.total}`);

    //confirm order
    await cart.clickToConfirmOrder()
    await expect(page.getByRole('heading', { name: 'Your order is successfully' })).toBeVisible()
  });

  test('Order a product with discount', async ({ page }) => {  
    const productList = new ProductList(page);
    const productCard = new ProductCard(page);
    const cart = new Cart(page);
    
    //Select One Product
    await productList.selectProductWithDiscount()
    await expect(page.getByRole('heading', { name: 'Yellow Duck' })).toBeVisible()
    
    // Added 3 instances of the product
    const productData = await productCard.selectQuantityProductAndAddToCart(2, true)
    const cartLink = page.getByRole('link', { name: /Cart: \d+ item\(s\)/ });
    await expect(cartLink).toContainText(/2 item\(s\)/);

    //Verify that product quantity and price match the expected values
    await cart.goToCart()
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(page.getByRole('cell', { name: productData.quantity, exact: true })).toBeVisible()
    await expect(page.getByRole('cell', { name: `$${productData.price}.00`, exact: true})).toBeVisible()
    await expect(page.getByRole('strong').filter({ hasText: '$' })).toContainText(`$${productData.total}`);

    //confirm order
    await cart.clickToConfirmOrder()
    await expect(page.getByRole('heading', { name: 'Your order is successfully' })).toBeVisible()
  });

  
});