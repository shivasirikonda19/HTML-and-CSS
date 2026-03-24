// seats.js

let selected = 0;

function pick(el) {
  el.classList.toggle("active");
  selected = document.querySelectorAll(".seat.active").length;

  // Show count feedback
  let info = document.querySelector(".seat-info");
  if (!info) {
    info = document.createElement("p");
    info.className = "seat-info";
    document.querySelector(".cabin").appendChild(info);
  }

  info.innerText = `🪑 Seats Selected: ${selected}`;
}