// Animate glowing cards randomly
const cards = document.querySelectorAll(".card");

setInterval(() => {
  cards.forEach(card => card.style.boxShadow = "0 0 30px rgba(0,255,255,0.4)");

  const randomCard = cards[Math.floor(Math.random() * cards.length)];
  if (randomCard) {
    randomCard.style.boxShadow = "0 0 60px cyan";
  }
}, 1200);

// Subtle parallax on mouse move
document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 40;
  const y = (window.innerHeight / 2 - e.pageY) / 40;
  document.querySelector(".dashboard").style.transform = 
    `translate(${x}px, ${y}px)`;
});