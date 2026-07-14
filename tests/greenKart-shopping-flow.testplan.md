# GreenKart Shopping Flow Test Plan

## Application Overview

End-to-end functional test plan for the GreenKart demo shop at rahulshettyacademy.com/seleniumPractise. Covers product discovery, search, quantity selection, add-to-cart interactions, cart preview, and checkout navigation.

## Test Scenarios

### 1. GreenKart Core Shopping Flows

**Seed:** `tests/seed.spec.ts`

#### 1.1. Search filters product list

**File:** `tests/greenKart-search.spec.ts`

**Steps:**
  1. Open the GreenKart home page.
    - expect: Page title is "GreenKart - veg and fruits kart".
    - expect: Search input placeholder reads "Search for Vegetables and Fruits".
  2. Enter "ca" into the search field.
    - expect: Product list updates to show matching items only.
    - expect: At least one product displayed contains "Cauliflower" or "Cucumber" in the name.
  3. Clear the search field and enter a non-matching value such as "xyz".
    - expect: No products are displayed or a message indicates no results.
    - expect: Existing product cards are hidden from the list.

#### 1.2. Add single item to cart from product card

**File:** `tests/greenKart-add-single-item.spec.ts`

**Steps:**
  1. Open the GreenKart home page.
    - expect: Product listing is visible.
    - expect: Cart icon is present in the header.
  2. Click the first product's "ADD TO CART" button.
    - expect: Cart preview opens or cart state updates.
    - expect: Cart icon indicates the item has been added.
  3. Open the cart preview if it is collapsed.
    - expect: Cart preview lists the added product.
    - expect: Product name and quantity appear in the cart summary.

#### 1.3. Adjust quantity before adding product to cart

**File:** `tests/greenKart-quantity-adjustment.spec.ts`

**Steps:**
  1. Open the GreenKart home page.
    - expect: Product cards show quantity controls for each item.
  2. Click the "+" control for a product twice to set quantity to 3.
    - expect: The product quantity input updates to "3".
  3. Click the corresponding "ADD TO CART" button.
    - expect: Cart preview shows the product with quantity 3.
    - expect: Item total reflects quantity correctly.
  4. Click the "–" control once before adding another product.
    - expect: The quantity decreases but remains at least 1.
    - expect: The new product can still be added successfully.

#### 1.4. Cart preview and proceed to checkout flow

**File:** `tests/greenKart-cart-preview.spec.ts`

**Steps:**
  1. Add one or more products to cart from the home page.
    - expect: The cart icon shows items added.
    - expect: Cart preview is available.
  2. Open the cart preview using the cart icon.
    - expect: Cart preview displays added products, quantities, and subtotal.
  3. Click the "PROCEED TO CHECKOUT" button.
    - expect: User is taken to the checkout page.
    - expect: The checkout page shows a cart summary and payment or promo controls.

#### 1.5. Verify product card content and pricing

**File:** `tests/greenKart-product-details.spec.ts`

**Steps:**
  1. Open the GreenKart home page.
    - expect: Each product card contains an image, name, price, quantity controls, and "ADD TO CART" button.
  2. Read the first product card details.
    - expect: Product name and price are displayed correctly.
    - expect: Quantity input defaults to "1".
  3. Check at least one fruit and one vegetable product card.
    - expect: Both fruit and vegetable items show consistent card layout.
    - expect: Price values are numeric and visible.

#### 1.6. Negative cart state and empty cart behavior

**File:** `tests/greenKart-empty-cart.spec.ts`

**Steps:**
  1. Open the GreenKart home page with no products added.
    - expect: Cart preview is empty if opened.
    - expect: A message like "You cart is empty!" is visible.
  2. Open the cart preview and then return to the home page.
    - expect: Cart remains empty until a product is added.
    - expect: No invalid cart state is displayed.
  3. Attempt to decrement quantity below 1 on a product card.
    - expect: Quantity remains at minimum allowed value (usually 1).
    - expect: No negative or zero quantity is accepted.
