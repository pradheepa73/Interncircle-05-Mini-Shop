/* ===== Products data ===== */
const products = [
  { id: 1,  name: "Nebula Notebook",    price: 180,  category: "Stationery", color: "#9b7bff", icon: "✎" },
  { id: 2,  name: "Orbit Pen Pack",     price: 95,   category: "Stationery", color: "#2ee6ff", icon: "🖊" },
  { id: 3,  name: "Aurora Desk Lamp",   price: 720,  category: "Lighting",   color: "#fbbf24", icon: "💡" },
  { id: 4,  name: "Pixel Mug",          price: 240,  category: "Kitchen",    color: "#ff5ca8", icon: "☕" },
  { id: 5,  name: "Comet Backpack",     price: 1499, category: "Bags",       color: "#4cc9f0", icon: "🎒" },
  { id: 6,  name: "Glow Stickers",      price: 60,   category: "Stationery", color: "#b388ff", icon: "✨" },
  { id: 7,  name: "Cosmic Water Bottle",price: 320,  category: "Kitchen",    color: "#a3e635", icon: "🧊" },
  { id: 8,  name: "Star Map Poster",    price: 150,  category: "Decor",      color: "#f72585", icon: "🌌" },
  { id: 9,  name: "Eclipse Headphones", price: 1999, category: "Tech",       color: "#6c63ff", icon: "🎧" },
  { id: 10, name: "Meteor Mousepad",    price: 210,  category: "Tech",       color: "#ff8c42", icon: "🖱" }
];

const DELIVERY_FEE = 40;
const FREE_DELIVERY_MIN = 500;
const STORAGE_KEY = "nova_shop_cart";
const CAROUSEL_RADIUS = 520; /* Bigger radius = cards spread out around a clear circle */

let cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
let carouselIndex = 0;

/* ===== Helpers ===== */
const money = (n) =>
  n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const findProduct = (id) => products.find((p) => p.id === Number(id));

/* ===== Cart operations ===== */
function addToCart(id) { cart[id] = (cart[id] || 0) + 1; save(); }
function changeQuantity(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  save();
}
function removeItem(id) { delete cart[id]; save(); }
function clearCart() { cart = {}; save(); }
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  render();
}

/* ===== Totals (reduce) ===== */
function totals() {
  const subtotal = Object.keys(cart).reduce((sum, id) => {
    const p = findProduct(id);
    return p ? sum + p.price * cart[id] : sum;
  }, 0);
  const delivery = subtotal > 0 && subtotal < FREE_DELIVERY_MIN ? DELIVERY_FEE : 0;
  return { subtotal, delivery, total: subtotal + delivery };
}

/* ===== Render Catalogue ===== */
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

/* ===== Render 3D Carousel (FIXED) ===== */
function renderCarousel() {
  const ring = document.getElementById("carouselRing");
  const count = products.length;
  const step = 360 / count;

  ring.innerHTML = products.map((p, i) => {
    const angle = step * i;
    return `
      <div class="carousel-card" data-id="${p.id}"
           style="transform: rotateY(${angle}deg) translateZ(${CAROUSEL_RADIUS}px)">
        <div class="cc-orb" style="background:linear-gradient(135deg, ${p.color}, ${p.color}aa)">${p.icon}</div>
        <h4>${p.name}</h4>
        <div class="cc-price">${money(p.price)}</div>
        <button class="cc-btn" data-id="${p.id}">Grab 🛸</button>
      </div>`;
  }).join("");

  updateCarousel();
}

function updateCarousel() {
  const step = 360 / products.length;
  const ring = document.getElementById("carouselRing");
  /* Tilt ring slightly (rotateX -12deg) and pull forward so front card is large & clear */
  ring.style.transform =
    `translateZ(-${CAROUSEL_RADIUS}px) rotateX(-12deg) rotateY(${-carouselIndex * step}deg)`;

  const counter = document.getElementById("carouselCounter");
  if (counter) {
    counter.textContent = `${(carouselIndex % products.length + products.length) % products.length + 1} / ${products.length}`;
  }
}

/* ===== Render Cart ===== */
function renderCart() {
  const tbody = document.getElementById("cart-body");
  const table = document.getElementById("cart-table");
  const totalsEl = document.getElementById("totals");
  const emptyEl = document.getElementById("cart-empty");
  const countEl = document.getElementById("cart-count");
  const checkoutBtn = document.getElementById("checkout-btn");
  const orbitZone = document.getElementById("orbitZone");

  const ids = Object.keys(cart);
  const totalItems = ids.reduce((s, id) => s + cart[id], 0);
  countEl.textContent = totalItems;

  if (ids.length === 0) {
    emptyEl.hidden = false;
    table.hidden = true;
    totalsEl.hidden = true;
    checkoutBtn.disabled = true;
    orbitZone.classList.remove("active");
    orbitZone.innerHTML = "";
    return;
  }

  emptyEl.hidden = true;
  table.hidden = false;
  totalsEl.hidden = false;
  checkoutBtn.disabled = false;

  /* Orbiting item bubbles */
  orbitZone.classList.add("active");
  orbitZone.innerHTML = ids.slice(0, 6).map((id, i) => {
    const p = findProduct(id);
    return `<div class="orbit-bubble"
      style="background:linear-gradient(135deg, ${p.color}, ${p.color}aa);
             animation-delay:${-i}s">${p.icon}</div>`;
  }).join("");

  /* Cart table rows */
  tbody.innerHTML = ids.map((id) => {
    const p = findProduct(id);
    const qty = cart[id];
    return `
    <tr>
      <td>${p.icon} ${p.name}</td>
      <td>
        <div class="qty">
          <button data-action="dec" data-id="${id}" aria-label="Decrease">−</button>
          <span>${qty}</span>
          <button data-action="inc" data-id="${id}" aria-label="Increase">+</button>
        </div>
      </td>
      <td>${money(p.price * qty)}</td>
      <td><button class="remove-btn" data-action="remove" data-id="${id}" aria-label="Remove">✕</button></td>
    </tr>`;
  }).join("");

  const t = totals();
  document.getElementById("subtotal").textContent = money(t.subtotal);
  document.getElementById("delivery").textContent = money(t.delivery);
  document.getElementById("total").textContent = money(t.total);
}

function render() { renderCart(); }

/* ===== Checkout Receipt ===== */
function openCheckout() {
  const dialog = document.getElementById("checkout-dialog");
  const list = document.getElementById("summary-list");
  list.innerHTML = Object.keys(cart).map((id) => {
    const p = findProduct(id);
    return `<li><span>${p.icon} ${p.name} × ${cart[id]}</span><span>${money(p.price * cart[id])}</span></li>`;
  }).join("");
  const t = totals();
  document.getElementById("dialog-total").textContent = money(t.total);
  dialog.showModal();
}

/* ===== Background Builder ===== */
function buildUniverse() {
  /* Twinkling stars */
  const starsEl = document.getElementById("stars");
  for (let i = 0; i < 80; i++) {
    const s = document.createElement("span");
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 3 + "s";
    s.style.animationDuration = 2 + Math.random() * 3 + "s";
    starsEl.appendChild(s);
  }

  /* Floating 3D crystals */
  const crystalsEl = document.getElementById("crystals");
  const emojis = ["🎁", "💎", "🛸", "⭐", "🌈", "🎈", "🧸"];
  for (let i = 0; i < 8; i++) {
    const c = document.createElement("div");
    c.className = "crystal";
    c.style.left = Math.random() * 100 + "%";
    c.style.animationDuration = (16 + Math.random() * 14) + "s";
    c.style.animationDelay = -Math.random() * 20 + "s";
    const emoji = emojis[i % emojis.length];
    c.innerHTML = `
      <div class="c-face c1">${emoji}</div>
      <div class="c-face c2">${emoji}</div>
      <div class="c-face c3">${emoji}</div>
      <div class="c-face c4">${emoji}</div>
      <div class="c-face c5">${emoji}</div>
      <div class="c-face c6">${emoji}</div>`;
    crystalsEl.appendChild(c);
  }

  /* Falling neon confetti */
  const confEl = document.getElementById("confetti");
  const palette = ["#2ee6ff", "#9b7bff", "#ff5ca8", "#fbbf24", "#a3e635"];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("span");
    p.style.left = Math.random() * 100 + "%";
    p.style.background = palette[i % palette.length];
    p.style.width = (4 + Math.random() * 5) + "px";
    p.style.height = (8 + Math.random() * 10) + "px";
    p.style.borderRadius = Math.random() > 0.5 ? "50%" : "3px";
    p.style.animationDuration = (8 + Math.random() * 10) + "s";
    p.style.animationDelay = Math.random() * 10 + "s";
    confEl.appendChild(p);
  }
}

/* ===== Events ===== */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const id = btn.dataset.id;

  if (btn.classList.contains("add-btn") || btn.classList.contains("cc-btn")) {
    addToCart(id);
    const original = btn.textContent;
    btn.textContent = "✓ Added";
    setTimeout(() => (btn.textContent = original), 900);
  }
  if (btn.dataset.action === "inc") changeQuantity(id, 1);
  if (btn.dataset.action === "dec") changeQuantity(id, -1);
  if (btn.dataset.action === "remove") removeItem(id);
});

document.getElementById("spinLeft").addEventListener("click", () => {
  carouselIndex -= 1;
  updateCarousel();
});
document.getElementById("spinRight").addEventListener("click", () => {
  carouselIndex += 1;
  updateCarousel();
});

document.getElementById("checkout-btn").addEventListener("click", openCheckout);
document.getElementById("close-dialog").addEventListener("click", () =>
  document.getElementById("checkout-dialog").close()
);
document.getElementById("clear-cart").addEventListener("click", () => {
  clearCart();
  document.getElementById("checkout-dialog").close();
});

/* ===== Init ===== */
buildUniverse();
renderCatalogue();
renderCarousel();
render();