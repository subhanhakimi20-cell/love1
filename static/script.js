const SECRET_LENGTH = 4;
let enteredPin = "";

const dots = document.getElementById("dots");
const keypad = document.getElementById("keypad");
const errorText = document.getElementById("error");
const lockscreen = document.getElementById("lockscreen");
const app = document.getElementById("app");
const clock = document.getElementById("clock");
const sparkleRoot = document.getElementById("sparkles");

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  clock.textContent = `${hours}:${minutes} ${ampm}`;
}

function updateDots() {
  const dotEls = dots.querySelectorAll(".dot");
  dotEls.forEach((dot, index) => {
    if (index < enteredPin.length) {
      dot.classList.add("filled");
      dot.textContent = "•";
    } else {
      dot.classList.remove("filled");
      dot.textContent = "";
    }
  });
}

async function verifyPin(pin) {
  const response = await fetch("/verify-pin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pin })
  });

  return response.json();
}

function unlockSite() {
  document.body.classList.add("unlocked");
  errorText.textContent = "";
}

function resetPin(showMessage = false) {
  enteredPin = "";
  updateDots();
  if (showMessage) {
    errorText.textContent = "Wrong passcode. Try again.";
  } else {
    errorText.textContent = "";
  }
}

keypad.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const key = btn.dataset.key;

  if (key === "clear") {
    enteredPin = enteredPin.slice(0, -1);
    updateDots();
    errorText.textContent = "";
    return;
  }

  if (key === "submit") {
    if (enteredPin.length === SECRET_LENGTH) {
      const result = await verifyPin(enteredPin);
      if (result.success) {
        unlockSite();
      } else {
        resetPin(true);
      }
    }
    return;
  }

  if (/^\d$/.test(key) && enteredPin.length < SECRET_LENGTH) {
    enteredPin += key;
    updateDots();
    errorText.textContent = "";

    if (enteredPin.length === SECRET_LENGTH) {
      const result = await verifyPin(enteredPin);
      if (result.success) {
        unlockSite();
      } else {
        resetPin(true);
      }
    }
  }
});

function makeSparkles() {
  const total = 34;
  for (let i = 0; i < total; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${100 + Math.random() * 20}%`;
    s.style.animationDuration = `${6 + Math.random() * 10}s`;
    s.style.animationDelay = `${Math.random() * 8}s`;
    s.style.opacity = `${0.25 + Math.random() * 0.65}`;
    s.style.transform = `scale(${0.5 + Math.random() * 1.2})`;
    sparkleRoot.appendChild(s);
  }
}

updateClock();
updateDots();
makeSparkles();
setInterval(updateClock, 1000);