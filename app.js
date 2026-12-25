/* ===== Data: at least 8 products (made-up) ===== */
const products = [
  { id: 1, name: "Nebula Notebook",   price: 180,  category: "Stationery", color: "#7c5cff", icon: "✎" },
  { id: 2, name: "Orbit Pen Pack",    price: 95,   category: "Stationery", color: "#00e0c6", icon: "🖊" },
  { id: 3, name: "Aurora Desk Lamp",  price: 720,  category: "Lighting",   color: "#ffb703", icon: "💡" },
  { id: 4, name: "Pixel Mug",         price: 240,  category: "Kitchen",    color: "#ff5ca8", icon: "☕" },
  { id: 5, name: "Comet Backpack",    price: 1499, category: "Bags",       color: "#4cc9f0", icon: "🎒" },
  { id: 6, name: "Glow Stickers",     price: 60,   category: "Stationery", color: "#b388ff", icon: "✨" },
  { id: 7, name: "Cosmic Water Bottle", price: 320, category: "Kitchen",  color: "#43e97b", icon: "🧊" },
  { id: 8, name: "Star Map Poster",   price: 150,  category: "Decor",      color: "#f72585", icon: "🌌" },
  { id: 9, name: "Eclipse Headphones",price: 1999, category: "Tech",       color: "#6c63ff", icon: "🎧" },
  { id: 10,name: "Meteor Mousepad",   price: 210,  category: "Tech",       color: "#ff8c42", icon: "🖱" }
];

const DELIVERY_FEE = 40;
const FREE_DELIVERY_MIN = 500;
const STORAGE_KEY = "nova_shop_cart";

/* ===== State ===== */
let cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

/* ===== Helpers ===== */
const money = (n) =>
  n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

const findProduct = (id) => products.find((p) => p.id === Number(id));

/* ===== Cart operations ===== */
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  save();
}

function changeQuantity(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  save();
}

function removeItem(id) {
  delete cart[id];
  save();
}

function clearCart() {
  cart = {};
  save();
}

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

/* ===== Render catalogue ===== */
function renderCatalogue() {
  const el = document.getElementById("catalogue");
  el.innerHTML = products
    .map(
      (p) => `
    <article class="card" data-id="${p.id}">
      <div class="orb" style="background:linear-gradient(135deg, ${p.color}, ${p.color}aa)">${p.icon}</div>
      <h3>${p.name}</h3>
      <div class="cat">${p.category}</div>
      <div class="price">${money(p.price)}</div>
      <button class="add-btn" data-id="${p.id}">Add to Cart</button>
    </article>`
    )
    .join("");
}

/* ===== Render cart ===== */
function renderCart() {
  const tbody = document.getElementById("cart-body");
  const table = document.getElementById("cart-table");
  const totalsEl = document.getElementById("totals");
  const emptyEl = document.getElementById("cart-empty");
  const countEl = document.getElementById("cart-count");
  const checkoutBtn = document.getElementById("checkout-btn");

  const ids = Object.keys(cart);
  const totalItems = ids.reduce((s, id) => s + cart[id], 0);
  countEl.textContent = `${totalItems} item${totalItems === 1 ? "" : "s"}`;

  if (ids.length === 0) {
    emptyEl.hidden = false;
    table.hidden = true;
    totalsEl.hidden = true;
    checkoutBtn.disabled = true;
    return;
  }

  emptyEl.hidden = true;
  table.hidden = false;
  totalsEl.hidden = false;
  checkoutBtn.disabled = false;

  tbody.innerHTML = ids
    .map((id) => {
      const p = findProduct(id);
      const qty = cart[id];
      return `
      <tr>
        <td>${p.name}</td>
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
    })
    .join("");

  const t = totals();
  document.getElementById("subtotal").textContent = money(t.subtotal);
  document.getElementById("delivery").textContent = money(t.delivery);
  document.getElementById("total").textContent = money(t.total);
}

/* ===== Render all ===== */
function render() {
  renderCart();
}

/* ===== Checkout preview ===== */
function openCheckout() {
  const dialog = document.getElementById("checkout-dialog");
  const list = document.getElementById("summary-list");

  list.innerHTML = Object.keys(cart)
    .map((id) => {
      const p = findProduct(id);
      return `<li><span>${p.name} × ${cart[id]}</span><span>${money(p.price * cart[id])}</span></li>`;
    })
    .join("");

  const t = totals();
  document.getElementById("dialog-total").textContent = money(t.total);
  dialog.showModal();
}

/* ===== Events ===== */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const id = btn.dataset.id;
  if (btn.classList.contains("add-btn")) addToCart(id);

  if (btn.dataset.action === "inc") changeQuantity(id, 1);
  if (btn.dataset.action === "dec") changeQuantity(id, -1);
  if (btn.dataset.action === "remove") removeItem(id);
});

document.getElementById("checkout-btn").addEventListener("click", openCheckout);
document.getElementById("close-dialog").addEventListener("click", () => {
  document.getElementById("checkout-dialog").close();
});
document.getElementById("clear-cart").addEventListener("click", () => {
  clearCart();
  document.getElementById("checkout-dialog").close();
});

/* ===== Init ===== */
renderCatalogue();
render();
