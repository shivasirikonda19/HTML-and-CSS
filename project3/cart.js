// ================= LOAD CART =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= ADD TO CART =================
function addToCart(id) {
  if (typeof productData === "undefined") return;

  let product = null;
  for (let category in productData) {
    product = productData[category].find(p => p.id === id);
    if (product) break;
  }
  if (!product) return;

  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty = Number(item.qty) + 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      qty: 1
      // ✅ Removed image field
    });
  }

  saveCart();
}

// ================= INCREASE =================
function increaseQty(id) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty = Number(item.qty) + 1;
  saveCart();
}

// ================= DECREASE =================
function decreaseQty(id) {
  const item = cart.find(i => i.id !== id);
  if (!item) return;

  item.qty = Number(item.qty) - 1;

  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  saveCart();
}

// ================= SAVE CART =================
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// ================= CART COUNT =================
function updateCartCount() {
  const badge = document.getElementById("cartCount");
  if (!badge) return;

  let count = 0;
  cart.forEach(item => {
    const q = Number(item.qty);
    if (!isNaN(q)) count += q;
  });

  badge.innerText = count;
}

// ================= RENDER CART =================
function renderCart() {
  const cartDiv = document.getElementById("cartItems");
  const totalDiv = document.getElementById("total");

  if (!cartDiv || !totalDiv) return;

  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const qty = Number(item.qty);
    const price = Number(item.price);

    if (isNaN(qty) || isNaN(price)) return;

    total += qty * price;

    cartDiv.innerHTML += `
      <div class="cart-item">
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <p>Price: ₹${item.price}</p>
        </div>

        <div class="cart-item-controls">
          <button onclick="decreaseQty(${item.id})">−</button>
          <span>${qty}</span>
          <button onclick="increaseQty(${item.id})">+</button>
        </div>

        <div class="cart-item-total">
          ₹${qty * price}
        </div>
      </div>
    `;
  });

  totalDiv.innerText = total;

  // Save total for payment page
  localStorage.setItem("cartTotal", total);
}

// ================= AUTO RUN =================
updateCartCount();
renderCart();
