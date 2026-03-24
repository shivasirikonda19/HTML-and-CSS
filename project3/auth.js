function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email && password) {
    localStorage.setItem("loggedIn", true);
    window.location.href = "products.html";
  } else {
    alert("Enter login details");
  }
}

