// ================= LOAD CART TOTAL =================
const totalAmount = document.getElementById("totalAmount");
const cartTotal = localStorage.getItem("cartTotal") || 0;
totalAmount.innerText = cartTotal;

// ================= PAYMENT OPTION TOGGLE =================
const cardRadio = document.getElementById("card");
const upiRadio = document.getElementById("upi");
const cardDetails = document.getElementById("cardDetails");
const upiDetails = document.getElementById("upiDetails");

cardRadio.addEventListener("change", togglePaymentDetails);
upiRadio.addEventListener("change", togglePaymentDetails);
document.getElementById("cod").addEventListener("change", togglePaymentDetails);
document.getElementById("wallet").addEventListener("change", togglePaymentDetails);

function togglePaymentDetails() {
  if (cardRadio.checked) {
    cardDetails.style.display = "block";
    upiDetails.style.display = "none";
  } else if (upiRadio.checked) {
    cardDetails.style.display = "none";
    upiDetails.style.display = "block";
  } else {
    cardDetails.style.display = "none";
    upiDetails.style.display = "none";
  }
}

// ================= CONFIRM ORDER =================
const confirmBtn = document.getElementById("confirmBtn");

confirmBtn.addEventListener("click", () => {
  alert("🎉 Order successfully placed!");
  // Clear cart after order
  localStorage.removeItem("cart");
  localStorage.removeItem("cartTotal");
  // Redirect to home or products page
  window.location.href = "products.html";
});
