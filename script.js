const CONFIG = {
  // Change this date if you ever want the love counter to start somewhere else.
  admiredSince: "2020-05-12T00:00:00",
};

// Replace these dummy URLs with your boyfriend's photos later.
// Keep the same shape: { src: "your-photo.jpg", title: "Cute caption" }
const images = [
  {
    src: "p1.png",
    title: "Intha handsome unte ela bava? 😍",
  },
  {
    src: "p2.png",
    title: "Nenu thisina pic kadha so inka cute unnav 🙈",
  },
  {
    src: "p3.png",
    title: "Mahesh Babu laa untadu mavodu 🥰",
  },
  {
    src: "p4.png",
    title: "How can someone be this cute? 🤌🏻",
  },
  {
    src: "p5.png",
    title: "Ee smile ke padipoina 😚",
  },
  {
    src: "p6.png",
    title: "Face laagane heart kuda cute untadhile 😘",
  },
];

// Add, remove, or edit quotes here.
const quotes = [
  "I love you ra",
  "Nuv chupinche love, care and affection asal evaru chupinchaleru bava",
  "Thanks for being in my life and making it much special bava",
  "Ee 6 years laagane life antha happy ga undham ra",
  "Ninnu chusthunnappudu nitho unnappudu I thank god a little more",
  "Can't wait to be with you forever ra",
  "I'm never gonna go a lil bit away from you baby",
  "My only soulmate is you bava",
];

const noMessages = ["Chudu kadha aa handsome evaro 😌", "No click chesthunnava 🙂‍↕️", "You know the answer ❤️"];
const heartColors = ["#f7b6cf", "#f3a9c5", "#ffd3e3"];

const $ = (selector) => document.querySelector(selector);
const heartField = $("#heartField");
const sparkleField = $("#sparkleField");
const landingPage = $("#landing");
const yesButton = $("#yesButton");
const noButton = $("#noButton");
const noMessage = $("#noMessage");
const galleryPage = $("#galleryPage");
const galleryTrack = $("#galleryTrack");
const modal = $("#photoModal");
const modalImage = $("#modalImage");
const modalQuote = $("#modalQuote");
const surpriseOverlay = $("#surpriseOverlay");

let activePhoto = 0;
let audioContext;
let musicNodes = [];
let isMusicPlaying = false;
let lastNoMove = 0;

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function createFloatingHearts() {
  for (let index = 0; index < 28; index += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = randomItem(["♥", "❤", "♡"]);
    heart.style.left = `${random(0, 100)}vw`;
    heart.style.setProperty("--size", `${random(1, 2.7)}rem`);
    heart.style.setProperty("--duration", `${random(12, 24)}s`);
    heart.style.setProperty("--drift", `${random(-70, 70)}px`);
    heart.style.animationDelay = `${random(-24, 0)}s`;
    heartField.appendChild(heart);
  }
}

function createSparkles() {
  for (let index = 0; index < 70; index += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = `${random(0, 100)}vw`;
    sparkle.style.setProperty("--size", `${random(2, 6)}px`);
    sparkle.style.setProperty("--duration", `${random(6, 15)}s`);
    sparkle.style.setProperty("--drift", `${random(-42, 42)}px`);
    sparkle.style.animationDelay = `${random(-15, 0)}s`;
    sparkleField.appendChild(sparkle);
  }
}

function moveNoButton(pointerEvent) {
  const now = Date.now();
  if (now - lastNoMove < 280) return;
  lastNoMove = now;

  if (!noButton.classList.contains("is-running")) {
    const rect = noButton.getBoundingClientRect();
    noButton.classList.add("is-running");
    noButton.style.left = `${rect.left}px`;
    noButton.style.top = `${rect.top}px`;
  }

  const buttonRect = noButton.getBoundingClientRect();
  const margin = 18;
  const maxLeft = window.innerWidth - buttonRect.width - margin;
  const maxTop = window.innerHeight - buttonRect.height - margin;
  const pointerX = pointerEvent?.clientX ?? buttonRect.left + buttonRect.width / 2;
  const pointerY = pointerEvent?.clientY ?? buttonRect.top + buttonRect.height / 2;
  let nextLeft = margin;
  let nextTop = margin;

  for (let attempt = 0; attempt < 16; attempt += 1) {
    const candidateLeft = random(margin, Math.max(margin, maxLeft));
    const candidateTop = random(margin, Math.max(margin, maxTop));
    const candidateCenterX = candidateLeft + buttonRect.width / 2;
    const candidateCenterY = candidateTop + buttonRect.height / 2;

    nextLeft = candidateLeft;
    nextTop = candidateTop;
    if (Math.hypot(candidateCenterX - pointerX, candidateCenterY - pointerY) > 190) break;
  }

  noButton.style.left = `${Math.min(Math.max(nextLeft, margin), maxLeft)}px`;
  noButton.style.top = `${Math.min(Math.max(nextTop, margin), maxTop)}px`;
  noMessage.textContent = randomItem(noMessages);
}

function nearbyNoButton(event) {
  if (!landingPage || landingPage.classList.contains("is-leaving")) return;

  const rect = noButton.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const distance = Math.hypot(event.clientX - centerX, event.clientY - centerY);

  if (distance < 115) {
    moveNoButton(event);
  }
}

function heartBurst(x = window.innerWidth / 2, y = window.innerHeight / 2, amount = 42) {
  for (let index = 0; index < amount; index += 1) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = randomItem(["♥", "❤", "♡"]);
    heart.style.setProperty("--x", `${x}px`);
    heart.style.setProperty("--y", `${y}px`);
    heart.style.setProperty("--dx", `${random(-260, 260)}px`);
    heart.style.setProperty("--dy", `${random(-260, 260)}px`);
    heart.style.setProperty("--rot", `${random(-180, 180)}deg`);
    heart.style.setProperty("--size", `${random(1, 2.6)}rem`);
    heart.style.setProperty("--color", randomItem(heartColors));
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 950);
  }
}

function confettiBurst(amount = 90) {
  for (let index = 0; index < amount; index += 1) {
    const confetti = document.createElement("span");
    confetti.className = "confetti";
    confetti.style.setProperty("--x", `${random(0, 100)}vw`);
    confetti.style.setProperty("--color", randomItem(heartColors));
    confetti.style.setProperty("--duration", `${random(2.2, 4.4)}s`);
    confetti.style.animationDelay = `${random(0, 0.8)}s`;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5200);
  }
}

function renderGallery() {
  if (!galleryTrack) return;
  galleryTrack.innerHTML = images
    .map(
      (image, index) => `
        <button class="photo-card glass" type="button" data-index="${index}" aria-label="Open ${image.title}">
          <img src="${image.src}" alt="${image.title}" loading="lazy">
          <span>${image.title}</span>
        </button>
      `,
    )
    .join("");
}

function setModalPhoto(index) {
  activePhoto = (index + images.length) % images.length;
  modalImage.src = images[activePhoto].src;
  modalImage.alt = images[activePhoto].title;
  modalQuote.textContent = randomItem(quotes);
}

function openModal(index) {
  setModalPhoto(index);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

function addCardHearts(card) {
  for (let index = 0; index < 5; index += 1) {
    const heart = document.createElement("span");
    heart.className = "mini-heart";
    heart.textContent = "♥";
    heart.style.left = `${random(12, 86)}%`;
    heart.style.top = `${random(18, 78)}%`;
    card.appendChild(heart);
    setTimeout(() => heart.remove(), 800);
  }
}

function updateCounter() {
  if (!$("#years")) return;
  const start = new Date(CONFIG.admiredSince);
  const parts = getCalendarDifference(start, new Date());

  setCounterUnit("years", parts.years, "Year");
  setCounterUnit("months", parts.months, "Month");
  setCounterUnit("days", parts.days, "Day");
  setCounterUnit("hours", parts.hours, "Hour", true);
  setCounterUnit("minutes", parts.minutes, "Minute", true);
  setCounterUnit("seconds", parts.seconds, "Second", true);
}

function setCounterUnit(id, value, label, pad = false) {
  $(`#${id}`).textContent = pad ? String(value).padStart(2, "0") : value;
  $(`[data-label-for="${id}"]`).textContent = value === 1 ? label : `${label}s`;
}

function getCalendarDifference(start, end) {
  if (end < start) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();
  let hours = end.getHours() - start.getHours();
  let minutes = end.getMinutes() - start.getMinutes();
  let seconds = end.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { years, months, days, hours, minutes, seconds };
}

function openGalleryPage(event) {
  const rect = yesButton.getBoundingClientRect();
  const x = event?.clientX ?? rect.left + rect.width / 2;
  const y = event?.clientY ?? rect.top + rect.height / 2;
  document.body.classList.add("screen-flash");
  noButton.style.pointerEvents = "none";
  noButton.style.opacity = "0";
  heartBurst(x, y, 70);
  landingPage.classList.add("is-leaving");

  setTimeout(() => {
    window.location.href = "gallery.html";
  }, 560);
  setTimeout(() => document.body.classList.remove("screen-flash"), 850);
}

function toggleLetter(isOpen) {
  const popup = $("#letterPopup");
  popup.classList.toggle("is-open", isOpen);
  popup.setAttribute("aria-hidden", String(!isOpen));
}

function showSurprise() {
  if (!surpriseOverlay) return;
  surpriseOverlay.classList.add("is-open");
  surpriseOverlay.setAttribute("aria-hidden", "false");
  heartBurst(window.innerWidth / 2, window.innerHeight / 2, 150);
  confettiBurst(120);
}

function setupParallax() {
  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 18;
    const y = (event.clientY / window.innerHeight - 0.5) * 18;
    document.querySelectorAll("[data-parallax]").forEach((section) => {
      section.style.setProperty("--parallax-x", `${-x}px`);
      section.style.setProperty("--parallax-y", `${-y}px`);
    });
  });
}

function startMusic() {
  audioContext = audioContext || new AudioContext();
  const now = audioContext.currentTime;
  const master = audioContext.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.045, now + 1.2);
  master.connect(audioContext.destination);

  const notes = [261.63, 329.63, 392, 523.25];
  musicNodes = notes.map((frequency, index) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = index % 2 ? "triangle" : "sine";
    osc.frequency.value = frequency / (index > 1 ? 2 : 1);
    gain.gain.value = 0.12 / notes.length;
    osc.connect(gain);
    gain.connect(master);
    osc.start(now + index * 0.04);
    return { osc, gain, master };
  });
}

function stopMusic() {
  const now = audioContext?.currentTime || 0;
  musicNodes.forEach(({ osc, master }) => {
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    osc.stop(now + 0.5);
  });
  musicNodes = [];
}

function toggleMusic() {
  const button = $("#musicToggle");
  isMusicPlaying = !isMusicPlaying;
  button.classList.toggle("is-playing", isMusicPlaying);
  button.setAttribute("aria-label", isMusicPlaying ? "Mute romantic music" : "Play romantic music");

  if (isMusicPlaying) {
    startMusic();
  } else {
    stopMusic();
  }
}

createFloatingHearts();
createSparkles();
renderGallery();
updateCounter();
setupParallax();
if ($("#years")) setInterval(updateCounter, 1000);

if (noButton) {
  window.addEventListener("pointermove", nearbyNoButton, { passive: true });
  noButton.addEventListener("pointerenter", moveNoButton);
  noButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    moveNoButton(event);
  });
  noButton.addEventListener("click", (event) => {
    event.preventDefault();
    moveNoButton(event);
  });
}
yesButton?.addEventListener("click", openGalleryPage);
$("#musicToggle").addEventListener("click", toggleMusic);
$("#secretHeart").addEventListener("click", () => toggleLetter(true));
$("#closeLetter").addEventListener("click", () => toggleLetter(false));
$("#surpriseButton")?.addEventListener("click", showSurprise);
surpriseOverlay?.addEventListener("click", () => {
  surpriseOverlay.classList.remove("is-open");
  surpriseOverlay.setAttribute("aria-hidden", "true");
});
$("#closeModal")?.addEventListener("click", closeModal);
$("#prevPhoto")?.addEventListener("click", () => setModalPhoto(activePhoto - 1));
$("#nextPhoto")?.addEventListener("click", () => setModalPhoto(activePhoto + 1));

galleryTrack?.addEventListener("click", (event) => {
  const card = event.target.closest(".photo-card");
  if (!card) return;
  addCardHearts(card);
  openModal(Number(card.dataset.index));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    toggleLetter(false);
    surpriseOverlay?.classList.remove("is-open");
  }
  if (modal?.classList.contains("is-open") && event.key === "ArrowRight") setModalPhoto(activePhoto + 1);
  if (modal?.classList.contains("is-open") && event.key === "ArrowLeft") setModalPhoto(activePhoto - 1);
});
