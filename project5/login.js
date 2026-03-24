// login.js

function login() {
  const u = document.getElementById("user").value;
  const p = document.getElementById("pass").value;
  const msg = document.getElementById("msg");

  if (u && p) {
    // Save login (frontend simulation)
    localStorage.setItem("neobus_user", u);

    // Show success feedback
    msg.innerText = "✅ Access Granted! Redirecting to booking...";
    msg.style.textShadow = "0 0 15px lime";

    // Neon pulse effect on success
    document.querySelector(".right").style.boxShadow = "0 0 60px lime";

    // Redirect after short delay
    setTimeout(() => {
      window.location.href = "search.html"; // booking page
    }, 1200);

  } else {
    msg.innerText = "❌ Authentication Failed. Enter credentials!";
    msg.style.textShadow = "0 0 10px red";
  }
}