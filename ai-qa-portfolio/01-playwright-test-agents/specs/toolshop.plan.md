# Toolshop test plan

This is a historical plan, not an execution report. The current suite covers
search, filtering, product details, adding to cart and negative login. Quantity
updates are quarantined; cart removal, successful login and checkout are not
implemented in the current suite.

## Search and filtering

- Search by product name and verify matching product cards.
- Filter by category and confirm the result set belongs to the selected category.

## Product details

- Open a product card and verify name, price, and add-to-cart control.

## Cart

- Add one or two items, update quantity, and remove an item.
- Confirm that cart totals update consistently.

## Login

- Sign in with the demo account published by Toolshop.
- Verify the signed-in navigation state and sign out.

## Checkout
- Complete checkout through the confirmation step using Toolshop's demo payment options.
- Stop before any real payment or external charge.
