const products = [
  { id: 1, name: "Phone", price: 15000 },
  { id: 2, name: "Headphones", price: 2000 },
  { id: 3, name: "Laptop", price: 60000 }
];

let cart = [];
let loggedIn = false;

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

// SPA Navigation
function showSection(id) {
  document.querySelectorAll(".page").forEach(p => p.style.display = "none");
  document.getElementById(id).style.display = "block";
}
showSection("products");

// Display Products
function displayProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    productList.innerHTML += `
      <div class="card">
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add</button>
      </div>
    `;
  });
}
displayProducts(products);

// Search
document.getElementById("search").addEventListener("input", e => {
  const val = e.target.value.toLowerCase();
  displayProducts(products.filter(p => p.name.toLowerCase().includes(val)));
});

// Filter
document.getElementById("filter").addEventListener("change", e => {
  let list = products;
  if (e.target.value === "low") list = products.filter(p => p.price < 5000);
  if (e.target.value === "high") list = products.filter(p => p.price >= 5000);
  displayProducts(list);
});

// Cart
function addToCart(id) {
  if (!loggedIn) return alert("Login first!");
  cart.push(products.find(p => p.id === id));
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price;
    cartItems.innerHTML += `
      <div>
        ${item.name} - ₹${item.price}
        <button onclick="remove(${i})">X</button>
      </div>
    `;
  });
  totalEl.textContent = total;
}

function remove(i) {
  cart.splice(i, 1);
  renderCart();
}

// Login
function login() {
  loggedIn = true;
  alert("Login successful");
  showSection("products");
}

// Checkout
function placeOrder() {
  alert("Order placed!");
  cart = [];
  renderCart();
  showSection("products");
}
