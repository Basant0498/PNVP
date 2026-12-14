const weddingDate = new Date("2027-05-02T18:00:00").getTime();
const whatsappMessage = encodeURIComponent("Hi, I would love to attend Niraj & Priyanka's wedding!");
const melody = [261.63, 329.63, 392, 440, 523.25, 440, 392, 329.63, 392, 440, 523.25, 587.33, 523.25, 440, 392, 329.63];
let audioContext;
let masterGain;
let melodyTimer;
let melodyIndex = 0;
let droneOscillators = [];
let musicPlaying = false;

const musicToggle = document.getElementById("musicToggle");

document.getElementById("whatsappHero").href =
  `https://wa.me/916353647411?text=${whatsappMessage}`;

document.getElementById("bestWishesForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const nameInput = document.getElementById("guestName");
  const messageInput = document.getElementById("guestMessage");
  const guestName = nameInput.value.trim();
  const guestMessage = messageInput.value.trim();
  nameInput.setCustomValidity(guestName ? "" : "Please enter your name.");
  messageInput.setCustomValidity(guestMessage ? "" : "Please enter your wishes.");
  if (!event.currentTarget.reportValidity()) return;

  const message = `Best wishes for Niraj & Priyanka!\n\nFrom: ${guestName}\n\n${guestMessage}`;
  const whatsappUrl = `https://wa.me/916353647411?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.getElementById("openInvite").addEventListener("click", () => {
  const gate = document.getElementById("gate");
  gate.classList.add("open");
  setTimeout(() => { gate.style.display = "none"; }, 800);
  startMusic();
});

musicToggle.addEventListener("click", () => {
  if (musicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
});

function updateMusicButton(isPlaying, unavailable = false) {
  musicPlaying = isPlaying;
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
  musicToggle.textContent = unavailable ? "♫ Music unavailable" : `♫ Music: ${isPlaying ? "On" : "Off"}`;
}

function playNote(frequency, startAt) {
  const filter = audioContext.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2400, startAt);

  const envelope = audioContext.createGain();
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(0.16, startAt + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + 1.1);
  filter.connect(envelope);
  envelope.connect(masterGain);

  [[frequency, "triangle", 0.22], [frequency, "sine", 0.7], [frequency * 2, "sine", 0.08]].forEach(
    ([pitch, type, volume]) => {
      const oscillator = audioContext.createOscillator();
      const partialGain = audioContext.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(pitch, startAt);
      partialGain.gain.setValueAtTime(volume, startAt);
      oscillator.connect(partialGain);
      partialGain.connect(filter);
      oscillator.start(startAt);
      oscillator.stop(startAt + 1.15);
    }
  );
}

function playDrone() {
  [[65.41, 0.16], [98, 0.09], [130.81, 0.045]].forEach(([frequency, volume]) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.value = volume;
    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start();
    droneOscillators.push(oscillator);
  });
}

async function startMusic() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    updateMusicButton(false, true);
    return;
  }

  try {
    if (!audioContext || audioContext.state === "closed") {
      audioContext = new AudioContextConstructor();
      masterGain = audioContext.createGain();
      masterGain.gain.value = 0.3;
      masterGain.connect(audioContext.destination);
    }
    await audioContext.resume();
    if (musicPlaying) return;

    masterGain.gain.cancelScheduledValues(audioContext.currentTime);
    masterGain.gain.setValueAtTime(0.3, audioContext.currentTime);
    updateMusicButton(true);
    playDrone();
    melodyIndex = 0;
    playNote(melody[melodyIndex], audioContext.currentTime + 0.05);
    melodyIndex = (melodyIndex + 1) % melody.length;
    melodyTimer = setInterval(() => {
      if (audioContext.state === "running") {
        playNote(melody[melodyIndex], audioContext.currentTime + 0.03);
        melodyIndex = (melodyIndex + 1) % melody.length;
      }
    }, 650);
  } catch (error) {
    console.error("Could not start background music.", error);
    updateMusicButton(false, true);
  }
}

function stopMusic() {
  clearInterval(melodyTimer);
  droneOscillators.forEach((oscillator) => oscillator.stop());
  droneOscillators = [];
  masterGain.gain.setTargetAtTime(0.0001, audioContext.currentTime, 0.04);
  updateMusicButton(false);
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
