const targetDate = new Date("November 30, 2025 23:59:59").getTime();

function updateCountdown() {
  const now = Date.now();
  let diff = targetDate - now;
  if (diff < 0) diff = 0;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const form = document.querySelector(".notify");
const msg = document.querySelector(".msg");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = form.querySelector("input").value.trim();

  if (!email) {
    msg.textContent = "Please enter a valid email.";
    return;
  }

  msg.textContent = "✅ Email subscription successful!";
  form.reset();
});