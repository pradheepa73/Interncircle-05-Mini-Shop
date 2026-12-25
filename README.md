<div align="center">

# Zero-G Toy Planet — 3D Interactive Mini E-Commerce App

**A creative, dependency-free 3D storefront that renders 10 products as orbiting zero-gravity planets around a glowing star — with drag-to-spin 3D orbit controls, billboard counter-rotated labels, a persistent Trophy Bag cart, fly-to-bag animations, and a holographic receipt checkout preview.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=GitHub%20Pages&logoColor=white)](https://pages.github.com/)

[![Live Demo](https://img.shields.io/badge/Live_Demo-22d3ee?style=for-the-badge)](https://pradheepa73.github.io/Interncircle-05-Mini-Shop/)
[![Vanilla JS](https://img.shields.io/badge/Dependencies-Zero-8b5cf6?style=for-the-badge)]()
[![License](https://img.shields.io/badge/License-MIT-34d399?style=for-the-badge)](LICENSE)
[![Accessibility](https://img.shields.io/badge/WCAG-AA_Compliant-22d3ee?style=for-the-badge)](https://www.w3.org/WAI/WCAG2AA-Conformance)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Features](#features)
- [Product Data & Cart Schema](#product-data--cart-schema)
- [3D Planet System](#3d-planet-system)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [Design Decisions](#design-decisions)
- [Error Handling & Security](#error-handling--security)
- [Accessibility](#accessibility)
- [Browser Support](#browser-support)
- [Roadmap](#roadmap)
- [Author](#author)
- [License](#license)

---

## Overview

**Zero-G Toy Planet** is an interactive 3D mini e-commerce storefront built as **InternCircle Fullstack Web Development — Project 05**.

Ten made-up products orbit a glowing central star on a tilted 3D ring. Each planet renders its icon, name, and price on a camera-facing billboard so labels always read left-to-right and never mirror. Users can drag the scene to spin the orbit, click a planet to snap it to the foreground, or use Prev / Next controls. Adding a toy launches a flying-orb animation toward the Trophy Bag panel, updates live totals with an automatic delivery rule, and persists the cart across reloads.

Everything runs in the browser with **vanilla HTML5, CSS3, and JavaScript** — no frameworks, no build step, no dependencies.

---

## Live Demo

> **https://pradheepa73.github.io/Interncircle-05-Mini-Shop/**

Hosted on **GitHub Pages**.

---

## Features

<table>
<tr>
<td width="50%">

### E-Commerce & Cart
- **10 made-up products** rendered dynamically from a JavaScript array
- Cart stored as an object keyed by **product `id`** (never array index)
- Add, increase, decrease, remove, and clear-cart actions
- Live **subtotal, delivery fee, and grand total** computed with `reduce`
- **Delivery rule**: ₹40 fee when `0 < subtotal < ₹500`; free at ₹500+
- Currency formatted with `toLocaleString('en-IN', { style: 'currency', currency: 'INR' })`
- **`localStorage` persistence** under `nova_shop_cart`
- **Native `<dialog>`** Holographic Receipt checkout preview
- Clearly labelled demonstration — no payment, no card details
- **Fly-to-bag animation** with cart badge bump
- Friendly empty-cart state and item removal

</td>
<td width="50%">

### 3D Planet & Visuals
- **True CSS 3D orbital system** (`perspective`, `preserve-3d`, `rotateX`, `rotateY`, `translateZ`)
- **Billboard counter-rotation** keeps product name and price readable at every orbital angle
- **Depth-based scaling, opacity, and brightness** — front planets pop, back planets recede
- **Drag-to-spin** with Pointer Events and automatic rotation pause/resume
- **Snap-to-front** animation with cubic ease-out
- **Rotating 3D promo cube** in the hero with six labelled faces
- **Animated dark nebula** with a 30-second hue cycle
- **Drifting aurora ribbon** and **pulsing spotlight halo** behind the stage
- Twinkling starfield plus falling **confetti and glowing sparkles**
- 3D tilt-on-hover catalogue cards with conic-gradient glow
- Dark base preserved so colourful planets stay high-contrast

</td>
</tr>
<tr>
<td width="50%">

### State & Error Handling
- Empty-cart message and disabled checkout button
- Guard against invalid product IDs in cart
- Safe JSON parsing for `localStorage` with fallback
- Resize handler rebuilds the orbit with responsive radius
- Auto-rotate pauses while dragging, resumes after snap
- Clear visual focus state on the front planet
- Graceful handling of missing DOM nodes

</td>
<td width="50%">

### Accessibility & Motion
- Semantic HTML: `header`, `main`, `section`, `aside`, `dialog`
- `aria-label` on icon buttons (quantity controls, remove)
- Keyboard-accessible Prev / Next / Grab controls
- Visible focus states
- **`prefers-reduced-motion`** disables all animations and transitions
- High-contrast text on dark glass panels
- Responsive breakpoints at `900px` and `760px`
- Orbit radius, planet size, and layout adapt on mobile

</td>
</tr>
</table>

---

## Product Data & Cart Schema

### Product Array

```js
const products = [
  { id: 1,  name: "Nebula Notebook",     price: 180,  category: "Stationery", color: "#9b7bff", icon: "✎" },
  { id: 2,  name: "Orbit Pen Pack",      price: 95,   category: "Stationery", color: "#2ee6ff", icon: "🖊" },
  { id: 3,  name: "Aurora Desk Lamp",    price: 720,  category: "Lighting",   color: "#fbbf24", icon: "💡" },
  { id: 4,  name: "Pixel Mug",           price: 240,  category: "Kitchen",    color: "#ff5ca8", icon: "☕" },
  { id: 5,  name: "Comet Backpack",      price: 1499, category: "Bags",       color: "#4cc9f0", icon: "🎒" },
  { id: 6,  name: "Glow Stickers",       price: 60,   category: "Stationery", color: "#b388ff", icon: "✨" },
  { id: 7,  name: "Cosmic Water Bottle", price: 320,  category: "Kitchen",    color: "#a3e635", icon: "🧊" },
  { id: 8,  name: "Star Map Poster",     price: 150,  category: "Decor",      color: "#f72585", icon: "🌌" },
  { id: 9,  name: "Eclipse Headphones",  price: 1999, category: "Tech",       color: "#6c63ff", icon: "🎧" },
  { id: 10, name: "Meteor Mousepad",     price: 210,  category: "Tech",       color: "#ff8c42", icon: "🖱" }
];
```

### Cart State Schema

```json
{
  "5": 2,
  "8": 1
}
```
Keys are product **IDs** mapped to quantities — never array positions.

### Totals Rules

| Rule | Formula |
| :--- | :--- |
| **Subtotal** | `Σ (product.price × cart[id])` across all cart keys |
| **Delivery** | `₹40` when `0 < subtotal < ₹500`; otherwise `₹0` |
| **Grand Total** | `subtotal + delivery` |
| **Display format** | `INR`, `maximumFractionDigits: 0` |

```js
function totals() {
  const subtotal = Object.keys(cart).reduce((sum, id) => {
    const p = findProduct(id);
    return p ? sum + p.price * cart[id] : sum;
  }, 0);

  const delivery =
    subtotal > 0 && subtotal < FREE_DELIVERY_MIN ? DELIVERY_FEE : 0;

  return { subtotal, delivery, total: subtotal + delivery };
}
```

---

## 3D Planet System

### Billboard Counter-Rotation

Each planet wrapper sits at `rotateY(planetAngle) translateZ(radius)` inside a rotating ring. To prevent product names and prices from appearing mirrored, the inner `.planet-billboard` is counter-rotated by the **exact combined angle**:

```js
billboard.style.transform =
  `rotateY(${-(step * i + rotation)}deg) rotateX(${-RING_TILT_DEG}deg) scale(${scale})`;
```

Because the billboard always ends up facing the camera flat, text is never reversed, regardless of which side of the orbit it is on.

### Depth-Based Visual Hierarchy

For each planet, depth is derived from `Math.cos(angle)`:

| Depth | Scale | Opacity | Brightness | z-index |
| :--- | :---: | :---: | :---: | :---: |
| **Front** (`cos ≈ 1`) | ~`1.45×` | `1.0` | `1.2` | highest |
| **Mid** (`cos ≈ 0`) | ~`1.0×` | `~0.78` | `~1.0` | middle |
| **Back** (`cos ≈ -1`) | ~`0.6×` | `0.55` | `0.8` | lowest |

### Orbit Controls

| Control | Behaviour |
| :--- | :--- |
| **Drag** | Pointer Events change `rotation` in real time |
| **Auto-rotate** | Continues at slow speed when idle |
| **Click planet** | Snaps that planet to the front with ease-out animation |
| **Prev / Next** | Steps focus to the previous / next product |
| **Grab** | Adds the focused product to the Trophy Bag |

---

## Tech Stack

| Layer | Technology | Notes |
| :---: | :--- | :--- |
| **Markup** | HTML5 (semantic) | `header`, `main`, `section`, `aside`, `dialog` |
| **Styling** | CSS3 | Grid, Flexbox, custom properties, 3D transforms, glassmorphism |
| **Scripting** | Vanilla JS | `map`, `reduce`, `find`, DOM creation, `localStorage`, Pointer Events |
| **3D Engine** | CSS 3D transforms | `perspective`, `preserve-3d`, `rotateX`, `rotateY`, `translateZ` |
| **Animation** | `requestAnimationFrame` | Orbit loop, fly-to-bag, billboard updates |
| **Storage** | `localStorage` | Cart persistence under `nova_shop_cart` |
| **Modal** | Native `<dialog>` | `showModal()` and `::backdrop` |
| **Hosting** | GitHub Pages | Static site, zero backend |

**Zero dependencies.** No frameworks, no npm, no bundler.

---

## Project Structure

```text
Interncircle-05-Mini-Shop/
|-- index.html      # Hero, 3D planet stage, focus card, catalogue, trophy bag, receipt dialog
|-- style.css       # Animated background, 3D orbit + billboard styles, glass UI, responsive
|-- app.js          # Product data, cart state, 3D orbit engine, totals, localStorage, modal
|-- LICENSE         # MIT License
`-- README.md       # Project documentation
```

---

## Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/pradheepa73/Interncircle-05-Mini-Shop.git
cd Interncircle-05-Mini-Shop

# 2. Open index.html in a browser
# Option A: double-click index.html
# Option B: open with VS Code Live Server
```

No install step, no build, no dependencies.

---

## How It Works

### Step 1 — Render catalogue from data
```js
function renderCatalogue() {
  const el = document.getElementById("catalogue");
  el.innerHTML = products.map((p) => `
    <article class="card" data-id="${p.id}">
      <div class="orb" style="background:linear-gradient(135deg, ${p.color}, ${p.color}aa)">${p.icon}</div>
      <h3>${p.name}</h3>
      <div class="cat">${p.category}</div>
      <div class="price">${money(p.price)}</div>
      <button class="add-btn" data-id="${p.id}">Add to Bag 🎒</button>
    </article>`).join("");
}
```

### Step 2 — Build the 3D planet ring
```js
ring.innerHTML = products.map((p, i) => {
  const angle = step * i;
  return `
    <div class="orbit-planet" data-id="${p.id}" data-index="${i}"
         style="transform: rotateY(${angle}deg) translateZ(${radius}px);">
      <div class="planet-billboard" ...>
        <span class="p-icon">${p.icon}</span>
        <span class="p-name">${p.name}</span>
        <span class="p-price">${money(p.price)}</span>
      </div>
    </div>`;
}).join("");
```

### Step 3 — Update every frame
```js
ring.style.transform = `rotateX(${RING_TILT_DEG}deg) rotateY(${rotation}deg)`;

const depth = (Math.cos(a * Math.PI / 180) + 1) / 2;
const scale = 0.6 + 0.85 * depth;

billboard.style.transform =
  `rotateY(${-(step * i + rotation)}deg) rotateX(${-RING_TILT_DEG}deg) scale(${scale})`;
```

### Step 4 — Manage cart state
```js
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  save();
}
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  render();
}
```

### Step 5 — Checkout preview
```js
function openCheckout() {
  const dialog = document.getElementById("checkout-dialog");
  const list = document.getElementById("summary-list");
  list.innerHTML = Object.keys(cart).map((id) => {
    const p = findProduct(id);
    return `<li><span>${p.icon} ${p.name} × ${cart[id]}</span><span>${money(p.price * cart[id])}</span></li>`;
  }).join("");
  document.getElementById("dialog-total").textContent = money(totals().total);
  dialog.showModal();
}
```

---

## Design Decisions

### 1. Orbital layout instead of a flat grid
Ten floating planet orbs on a tilted 3D ring give every product room to breathe and turn browsing into an interaction rather than a scroll.

### 2. Billboard counter-rotation for readable 3D labels
Text inside a rotating 3D ring mirrors when it crosses the back of the orbit. Counter-rotating the inner face by the exact combined angle keeps every name and price facing the camera flat.

### 3. Depth-based scaling and dimming
Using `Math.cos(angle)`, front planets grow and glow while back planets shrink and dim smoothly. No planet ever hard-vanishes, so every item stays findable.

### 4. ID-keyed cart
The cart is `{ [productId]: quantity }`, so lookups never depend on array order — resilient to reordering, filtering, or future data changes.

### 5. `reduce` for totals
Subtotal, delivery, and grand total are all derived cleanly from the cart with `reduce` and a single `totals()` function. Delivery logic lives in one place.

### 6. Native `<dialog>` for checkout
The Holographic Receipt uses the browser's built-in modal dialog for focus trapping, `Esc` to close, and `::backdrop` styling — no modal library needed.

### 7. Animated but dark background
The nebula cycles hue, aurora drifts, halo pulses, and confetti falls — but the base stays dark so the colourful planets remain high-contrast and readable.

---

## Error Handling & Security

- **Invalid product ID** -> `findProduct` returns `undefined`; totals safely skip it
- **Malformed `localStorage`** -> JSON parse wrapped with fallback to `{}`
- **Empty cart** -> friendly message, disabled checkout button
- **Resize** -> orbit rebuilds with responsive radius
- **No `eval` / no external scripts** -> pure vanilla JS
- **LocalStorage safety** -> cart saved as JSON, parsed defensively
- **No payment collection** -> checkout explicitly labelled as a demonstration
- **No card details requested** -> per InternCircle Project 05 rules
- **No external images or fonts** -> instant load, no third-party requests

---

## Accessibility

| Criterion | Implementation |
| :--- | :--- |
| Semantic HTML | `header`, `main`, `section`, `aside`, `dialog` |
| Button labels | `aria-label` on quantity and remove buttons |
| Keyboard access | Tab reaches all controls; Enter/Space activates |
| Focus visibility | Visible focus styles on interactive elements |
| Dialog semantics | Native `<dialog>` with `showModal()` |
| Motion preferences | `prefers-reduced-motion` disables animations |
| Contrast | Light text on dark glass panels |
| Responsive | Layout adapts at `900px` and `760px` |

---

## Browser Support

| Browser | Version | Status |
| :--- | :---: | :---: |
| Chrome / Edge | 90+ | Tested |
| Firefox | 88+ | Tested |
| Safari | 14+ | Tested |
| Mobile Chrome / Safari | modern | Tested |

Browsers without CSS 3D transforms or `<dialog>` still render a functional catalogue and cart.

---

## Roadmap

- [x] Dynamic rendering from JS product array
- [x] 10 products with name, price, category, colour, icon
- [x] Cart keyed by product ID
- [x] Add, increase, decrease, remove, clear cart
- [x] `reduce`-based subtotal, delivery, grand total
- [x] ₹40 delivery rule under ₹500, free above
- [x] INR currency formatting
- [x] `localStorage` persistence
- [x] Native `<dialog>` checkout preview
- [x] Demo-only, no payment collection
- [x] True 3D orbital product system
- [x] Billboard counter-rotation for readable labels
- [x] Depth-based scaling and dimming
- [x] Drag-to-spin with Pointer Events
- [x] Snap-to-front animation
- [x] Fly-to-bag animation with badge bump
- [x] Animated nebula, aurora, halo, confetti
- [x] 3D promo cube in hero
- [x] `prefers-reduced-motion` support
- [x] Responsive mobile layout
- [ ] Optional: product search / category filter
- [ ] Optional: quantity input field
- [ ] Optional: wishlist

---

## Author

**Pradheepa M**  
B.Sc. Computer Science with Cybersecurity  
InternCircle Fullstack Web Development — Project 05

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pradheepa-m-051728372)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/pradheepa73)
[![Email](https://img.shields.io/badge/Email-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:pradheepa378@gmail.com)

---

## License

Open source under the [MIT License](LICENSE).

---

<div align="center">

**If you found this useful, consider giving it a star!**

</div>
