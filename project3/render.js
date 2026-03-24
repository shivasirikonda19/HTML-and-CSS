function renderProducts() {

  const container = document.getElementById("products");

  // if this page doesn't have products container, do nothing
  if (!container) {
    return;
  }

  container.innerHTML = "";

  for (let category in productData) {

    let html = `<h3>${category}</h3><div class="row">`;

    productData[category].forEach(p => {
      html += `
        <div class="card">
          <img src="${p.img}">
          <h4>${p.name}</h4>
          <p>₹${p.price}</p>
          <p>⭐ ${p.rating}</p>
          <button onclick="addToCart(${p.id})">ADD</button>
        </div>
      `;
    });

    html += `</div>`;
    container.innerHTML += html;
  }
}

// ✅ call function AFTER definition
renderProducts();
