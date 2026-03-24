// Login success popup
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload
    document.getElementById("loginModal").classList.add("show");
  });
}

// Signup success popup
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload
    document.getElementById("signupModal").classList.add("show");
  });
}

// Close modal (used in both pages)
function closeModal(id) {
  document.getElementById(id).classList.remove("show");
}