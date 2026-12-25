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

const ORBIT_RADIUS = 400;
const RING_TILT_DEG = -12;

let cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
let rotation = 0;
let autoRotate = true;
let dragging = false;
let dragStartX = 0;
let dragStartRot = 0;
let focusedIndex = 0;
let rafId = null;

const money = (n) =>
  n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const findProduct = (id) => products.find((p) => p.id === Number(id));

/* ===== Cart ===== */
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

/* ===== Totals ===== */
function totals() {
  const subtotal = Object.keys(cart).reduce((sum, id) => {
    const p = findProduct(id);
    return p ? sum + p.price * cart[id] : sum;
  }, 0);
  const delivery = subtotal > 0 && subtotal < FREE_DELIVERY_MIN ? DELIVERY_FEE : 0;
  return { subtotal, delivery, total: subtotal + delivery };
}

/* ===== Catalogue ===== */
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

/* ===== Planet System ===== */
function getRadius() {
  return window.innerWidth < 760 ? 230 : ORBIT_RADIUS;
}

function buildPlanetSystem() {
  const ring = document.getElementById("orbitRing");
  const count = products.length;
  const radius = getRadius();
  const step = 360 / count;

  ring.innerHTML = products.map((p, i) => {
    const angle = step * i;
    return `
      <div class="orbit-planet" data-id="${p.id}" data-index="${i}"
           style="transform: rotateY(${angle}deg) translateZ(${radius}px);">
        <div class="planet-billboard"
             style="background: radial-gradient(circle at 35% 30%, ${p.color}, ${p.color}aa 55%, #0a0618 100%);">
          <span class="p-icon">${p.icon}</span>
          <span class="p-name">${p.name}</span>
          <span class="p-price">${money(p.price)}</span>
        </div>
      </div>`;
  }).join("");

  updatePlanetTransforms();
  startAutoRotate();
}

function updatePlanetTransforms() {
  const ring = document.getElementById("orbitRing");
  const count = products.length;
  const step = 360 / count;

  ring.style.transform = `rotateX(${RING_TILT_DEG}deg) rotateY(${rotation}deg)`;

  let bestIndex = 0;
  let bestDist = 999;

  document.querySelectorAll(".orbit-planet").forEach((el, i) => {
    const planetAngle = step * i + rotation;
    let a = ((planetAngle % 360) + 540) % 360 - 180;
    const dist = Math.abs(a);
    if (dist < bestDist) { bestDist = dist; bestIndex = i; }

    const isFront = dist < (step / 2);
    el.classList.toggle("focused", isFront);

    const depth = (Math.cos(a * Math.PI / 180) + 1) / 2;
    const scale = 0.6 + 0.85 * depth;
    const opacity = 0.55 + 0.45 * depth;
    const brightness = 0.8 + 0.4 * depth;

    const billboard = el.querySelector(".planet-billboard");
    if (billboard) {
      billboard.style.transform =
        `rotateY(${-(step * i + rotation)}deg) rotateX(${-RING_TILT_DEG}deg) scale(${scale})`;
      billboard.style.opacity = opacity;
      billboard.style.filter = `brightness(${brightness})`;
    }

    el.style.zIndex = String(10 + Math.round(depth * 100));
  });

  focusedIndex = bestIndex;
  updateFocusCard();
}

function updateFocusCard() {
  const p = products[focusedIndex];
  if (!p) return;
  const orb = document.getElementById("focusOrb");
  orb.textContent = p.icon;
  orb.style.background = `linear-gradient(135deg, ${p.color}, ${p.color}aa)`;
  document.getElementById("focusName").textContent = p.name;
  document.getElementById("focusCat").textContent = p.category;
  document.getElementById("focusPrice").textContent = money(p.price);
  document.getElementById("focusAdd").dataset.id = p.id;
}

function startAutoRotate() {
  cancelAnimationFrame(rafId);
  let last = performance.now();
  function loop(now) {
    const dt = now - last;
    last = now;
    if (autoRotate && !dragging) {
      rotation += dt * 0.012;
      updatePlanetTransforms();
    }
    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);
}

function initDrag() {
  const stage = document.getElementById("planetStage");
  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    dragStartX = e.clientX;
    dragStartRot = rotation;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    rotation = dragStartRot + dx * 0.4;
    updatePlanetTransforms();
  });
  const endDrag = () => { dragging = false; };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("pointerleave", endDrag);
}

/* ===== Cart render ===== */
function renderCart() {
  const tbody = document.getElementById("cart-body");
  const table = document.getElementById("cart-table");
  const totalsEl = document.getElementById("totals");
  const emptyEl = document.getElementById("cart-empty");
  const countEl = document.getElementById("cart-count");
  const checkoutBtn = document.getElementById("checkout-btn");

  const ids = Object.keys(cart);
  const totalItems = ids.reduce((s, id) => s + cart[id], 0);
  countEl.textContent = totalItems;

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

/* ===== Fly-to-bag ===== */
function flyToBag(product) {
  const bag = document.getElementById("trophyBag");
  const bagRect = bag.getBoundingClientRect();
  const orb = document.createElement("div");
  orb.className = "flying-orb";
  orb.textContent = product.icon;
  orb.style.background = `linear-gradient(135deg, ${product.color}, ${product.color}aa)`;
  orb.style.left = (window.innerWidth / 2 - 30) + "px";
  orb.style.top = (window.innerHeight / 2 - 30) + "px";
  document.body.appendChild(orb);

  const targetX = bagRect.left + bagRect.width / 2 - 30;
  const targetY = bagRect.top + 40;

  requestAnimationFrame(() => {
    orb.style.transition = "all 0.8s cubic-bezier(.4,0,.2,1)";
    orb.style.left = targetX + "px";
    orb.style.top = targetY + "px";
    orb.style.transform = "scale(0.4) rotate(360deg)";
    orb.style.opacity = "0.3";
  });

  setTimeout(() => {
    orb.remove();
    const badge = document.getElementById("cart-count");
    badge.classList.add("bump");
    setTimeout(() => badge.classList.remove("bump"), 400);
  }, 820);
}

/* ===== Checkout ===== */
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

/* ===== Background ===== */
function buildUniverse() {
  const starsEl = document.getElementById("stars");
  for (let i = 0; i < 80; i++) {
    const s = document.createElement("span");
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 3 + "s";
    s.style.animationDuration = 2 + Math.random() * 3 + "s";
    starsEl.appendChild(s);
  }

  const confEl = document.getElementById("confetti");
  const palette = ["#2ee6ff", "#9b7bff", "#ff5ca8", "#fbbf24", "#a3e635", "#ff8c42"];
  for (let i = 0; i < 36; i++) {
    const p = document.createElement("span");
    p.style.left = Math.random() * 100 + "%";
    p.style.background = palette[i % palette.length];
    const isSparkle = i % 3 === 0;
    p.style.width = isSparkle ? "4px" : (4 + Math.random() * 5) + "px";
    p.style.height = isSparkle ? "4px" : (8 + Math.random() * 10) + "px";
    p.style.borderRadius = isSparkle ? "50%" : (Math.random() > 0.5 ? "50%" : "3px");
    p.style.boxShadow = isSparkle ? "0 0 10px currentColor" : "none";
    p.style.animationDuration = (8 + Math.random() * 10) + "s";
    p.style.animationDelay = Math.random() * 10 + "s";
    confEl.appendChild(p);
  }
}

/* ===== Events ===== */
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest(".add-btn");
  if (addBtn) {
    const id = addBtn.dataset.id;
    const p = findProduct(id);
    addToCart(id);
    if (p) flyToBag(p);
    const original = addBtn.textContent;
    addBtn.textContent = "✓ Added";
    setTimeout(() => (addBtn.textContent = original), 900);
    return;
  }

  const actionBtn = e.target.closest("[data-action]");
  if (actionBtn) {
    const id = actionBtn.dataset.id;
    if (actionBtn.dataset.action === "inc") changeQuantity(id, 1);
    if (actionBtn.dataset.action === "dec") changeQuantity(id, -1);
    if (actionBtn.dataset.action === "remove") removeItem(id);
    return;
  }

  const planet = e.target.closest(".orbit-planet");
  if (planet) {
    const idx = Number(planet.dataset.index);
    const targetAngle = -((360 / products.length) * idx);
    const current = rotation % 360;
    let diff = targetAngle - current;
    diff = ((diff + 540) % 360) - 180;
    animateRotation(rotation + diff);
  }
});

function animateRotation(target) {
  autoRotate = false;
  const start = rotation;
  const duration = 700;
  const t0 = performance.now();
  function step(now) {
    const t = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    rotation = start + (target - start) * eased;
    updatePlanetTransforms();
    if (t < 1) requestAnimationFrame(step);
    else setTimeout(() => (autoRotate = true), 1500);
  }
  requestAnimationFrame(step);
}

document.getElementById("focusPrev").addEventListener("click", () => {
  const count = products.length;
  const targetIdx = (focusedIndex - 1 + count) % count;
  const targetAngle = -((360 / count) * targetIdx);
  const current = rotation % 360;
  let diff = targetAngle - current;
  diff = ((diff + 540) % 360) - 180;
  animateRotation(rotation + diff);
});
document.getElementById("focusNext").addEventListener("click", () => {
  const count = products.length;
  const targetIdx = (focusedIndex + 1) % count;
  const targetAngle = -((360 / count) * targetIdx);
  const current = rotation % 360;
  let diff = targetAngle - current;
  diff = ((diff + 540) % 360) - 180;
  animateRotation(rotation + diff);
});

document.getElementById("checkout-btn").addEventListener("click", openCheckout);
document.getElementById("close-dialog").addEventListener("click", () =>
  document.getElementById("checkout-dialog").close()
);
document.getElementById("clear-cart").addEventListener("click", () => {
  clearCart();
  document.getElementById("checkout-dialog").close();
});

window.addEventListener("resize", () => {
  buildPlanetSystem();
});

/* ===== Init ===== */
buildUniverse();
renderCatalogue();
buildPlanetSystem();
initDrag();
render();