const music = document.getElementById("bg-music");
const celebrateBtn = document.getElementById("celebrateBtn");

celebrateBtn.addEventListener("click", () => {
  music.volume = 0.5;
  music.play().catch(() => {});

  launchConfetti();
});

/******** CONFETTI ********/
function launchConfetti() {
  const duration = 2000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 8,
      spread: 70,
      origin: { y: 0.3 },
      colors: ["#4da6ff", "#76c1ff", "#d0ebff", "#ffffff"]
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
