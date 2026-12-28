const weddingDate = new Date("2027-05-08T18:00:00").getTime();
const whatsappNumber = "916353647411";
const whatsappMessage = encodeURIComponent("Hi, I would love to attend Priyanka & Niraj's wedding!");
const backgroundMusic = document.getElementById("backgroundMusic");
let musicStarting = false;

function initializeRevealEffects() {
  if (!("IntersectionObserver" in window)) return;

  const revealItems = document.querySelectorAll(
    ".royal-card, .person-card, .countdown-section .container, .section-heading, .day-card, .event-card, .location-card, .story-grid article, .wishes-card, .info-card"
  );
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}

initializeRevealEffects();

document.getElementById("whatsappHero").href =
  `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

const invitationMessage =
  `Priyanka & Niraj's wedding invitation — 08 May 2027. Join us for the celebrations: ${window.location.href}`;
document.getElementById("whatsappShare").href =
  `https://wa.me/?text=${encodeURIComponent(invitationMessage)}`;
document.getElementById("notifyFamily").href =
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I received Priyanka & Niraj's wedding invitation. Looking forward to celebrating with you!")}`;
document.getElementById("contactFamily").href =
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I have a question about Priyanka & Niraj's wedding.")}`;
document.getElementById("footerWhatsapp").href =
  `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
document.getElementById("familyPhone").href =
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I would like to contact you about Priyanka & Niraj's wedding.")}`;

document.getElementById("copyInvite").addEventListener("click", async () => {
  const copyStatus = document.getElementById("copyStatus");
  try {
    if (!navigator.clipboard) {
      throw new Error("Clipboard access is unavailable in this browser context.");
    }
    await navigator.clipboard.writeText(window.location.href);
    copyStatus.textContent = "Invitation link copied.";
  } catch (error) {
    console.error("Could not copy the invitation link.", error);
    copyStatus.textContent = "Could not copy automatically. Copy the address from your browser.";
  }
});

document.getElementById("bestWishesForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const nameInput = document.getElementById("guestName");
  const messageInput = document.getElementById("guestMessage");
  const guestName = nameInput.value.trim();
  const guestMessage = messageInput.value.trim();
  nameInput.setCustomValidity(guestName ? "" : "Please enter your name.");
  messageInput.setCustomValidity(guestMessage ? "" : "Please enter your wishes.");
  if (!event.currentTarget.reportValidity()) return;

  const message = `Best wishes for Priyanka & Niraj!\n\nFrom: ${guestName}\n\n${guestMessage}`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.getElementById("openInvite").addEventListener("click", () => {
  const gate = document.getElementById("gate");
  gate.classList.add("open");
  setTimeout(() => { gate.style.display = "none"; }, 800);
  startMusic();
});

document.getElementById("exploreCelebrations").addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("invitation").scrollIntoView({ behavior: "smooth", block: "start" });
  startMusic();
});

async function startMusic() {
  if (!backgroundMusic) {
    console.error("Background music could not be found.");
    return;
  }
  if (!backgroundMusic.paused || musicStarting) return;

  musicStarting = true;
  try {
    await backgroundMusic.play();
  } catch (error) {
    console.error("Could not start background music.", error);
  } finally {
    musicStarting = false;
  }
}

function updateCountdown() {
  let diff = Math.max(0, weddingDate - Date.now());
  const days = Math.floor(diff / 86400000);
  diff -= days * 86400000;
  const hours = Math.floor(diff / 3600000);
  diff -= hours * 3600000;
  const minutes = Math.floor(diff / 60000);
  diff -= minutes * 60000;
  const seconds = Math.floor(diff / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);
