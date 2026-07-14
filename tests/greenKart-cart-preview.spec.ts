// spec: tests/greenKart-shopping-flow.testplan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('GreenKart Core Shopping Flows', () => {
  test('Cart preview and proceed to checkout flow', async ({ page }) => {
    // 1. Open the GreenKart home page.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page).toHaveTitle('GreenKart - veg and fruits kart');

    // 2. Add one or more products to cart from the home page.
    const firstProduct = page.locator('div.product').first();
    await firstProduct.locator('button:has-text("ADD TO CART")').click();

    // 3. Open the cart preview using the cart icon.
    const cartIcon = page.locator('a.cart-icon');
    await cartIcon.click();
    const cartPreview = page.locator('.cart-preview');
    await expect(cartPreview).toBeVisible();

    // 4. Verify cart preview displays added products, quantities, and subtotal.
    const cartItemLocator = cartPreview.locator('.cart-item');
    await expect(cartItemLocator.first()).toBeVisible();
    const itemCount = await cartItemLocator.count();
    expect(itemCount).toBeGreaterThan(0);
    //New changes for new branch

    // 5. Click the "PROCEED TO CHECKOUT" button and verify navigation.
    await page.locator('button:has-text("PROCEED TO CHECKOUT")').click();
    await expect(page).not.toHaveURL('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page.locator('text=Place Order')).toBeVisible();
  });
});
