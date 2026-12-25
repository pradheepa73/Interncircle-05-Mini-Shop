# Nova Shop — Project 05 (InternCircle Fullstack Web Development)

A 3D, colourful interactive mini e-commerce app built with vanilla HTML, CSS and JavaScript.

## Chosen option
**Mini E-Commerce App (product catalogue + cart)** — instead of the quiz.

## Features
- 10 products rendered dynamically from a JS array (no hand-written HTML cards)
- Add to cart, increase/decrease quantity, remove item
- Item count badge, subtotal, delivery fee and grand total
- Delivery rule: **₹40 fee when subtotal is between ₹0 and ₹500; free delivery at ₹500+**
- Checkout preview modal (`<dialog>`) — clearly labelled as a demonstration, no payment
- Cart persists across reloads via `localStorage`
- Responsive layout, 3D hover tilt cards, animated gradient hero

## How totals are calculated
- **Subtotal** = `reduce` over cart ids: `product.price × quantity`
- **Delivery** = ₹40 if `0 < subtotal < 500`, otherwise ₹0
- **Total** = subtotal + delivery
- All money formatted with `toLocaleString('en-IN', { style: 'currency', currency: 'INR' })`

## Run locally
Open `index.html` with VS Code Live Server (or any static server).

## Files
- `index.html` — structure
- `style.css` — 3D / colourful styling
- `app.js` — data, state, rendering, totals, modal
