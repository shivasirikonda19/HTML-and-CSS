// search.js

if (!localStorage.getItem("neobus_user")) {
  window.location.href = "login.html";
}

function go() {
  const res = document.getElementById("res");
  res.innerHTML = "🔍 Scanning routes...";

  setTimeout(() => {
    res.innerHTML = `
      <div class="route-card glass">
        <h3>Neo Express</h3>
        <p>🕒 6h 20m</p>
        <p>💰 ₹850</p>
        <a href="seats.html" class="route-btn">Select Seats →</a>
      </div>

      <div class="route-card glass">
        <h3>CyberLine</h3>
        <p>🕒 7h 10m</p>
        <p>💰 ₹720</p>
        <a href="seats.html" class="route-btn">Select Seats →</a>
      </div>

      <div class="route-card glass">
        <h3>Night Rider</h3>
        <p>🕒 5h 50m</p>
        <p>💰 ₹980</p>
        <a href="seats.html" class="route-btn">Select Seats →</a>
      </div>
    `;
  }, 1200);
}