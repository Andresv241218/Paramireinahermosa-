const openButton = document.getElementById("openButton");
const invitation = document.getElementById("invitation");
const waxSeal = document.getElementById("waxSeal");
const yesButton = document.getElementById("yesButton");
const toast = document.getElementById("toast");
const petalLayer = document.getElementById("petalLayer");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 4200);
}

function releasePetals(amount = 22) {
  const symbols = ["✿", "❀", "♥"];
  for (let i = 0; i < amount; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.fontSize = `${12 + Math.random() * 15}px`;
    petal.style.animationDuration = `${5 + Math.random() * 5}s`;
    petal.style.setProperty("--drift", `${-90 + Math.random() * 180}px`);
    petalLayer.appendChild(petal);
    window.setTimeout(() => petal.remove(), 10500);
  }
}

openButton.addEventListener("click", () => {
  openButton.disabled = true;
  openButton.textContent = "El pergamino se está abriendo…";
  waxSeal.style.transform = "scale(1.45) rotate(-18deg)";
  waxSeal.style.opacity = "0";
  window.setTimeout(() => {
    waxSeal.remove();
    openButton.remove();
    invitation.classList.remove("hidden");
    releasePetals(18);
  }, 650);
});

yesButton.addEventListener("click", () => {
  releasePetals(34);
  showToast("¡Sabía que dirías que sí! ❤️ Nos espera una noche especial.");
  yesButton.textContent = "¡Cita aceptada! ❤️";
  yesButton.disabled = true;
});
