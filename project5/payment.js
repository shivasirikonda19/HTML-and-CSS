// payment.js

function pay() {
  const msg = document.getElementById("msg");

  msg.innerText = "⏳ Processing transaction...";
  msg.style.textShadow = "0 0 10px cyan";

  setTimeout(() => {
    msg.innerText = "✅ Payment Successful! Booking Confirmed.";
    msg.style.textShadow = "0 0 20px lime";
  }, 1500);
}