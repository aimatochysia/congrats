import confetti from "canvas-confetti";

const envelopeWrapper = document.getElementById("envelope-wrapper");
const partyContent = document.getElementById("party-content");
const chaosBtn = document.getElementById("chaos-btn");
const faceContainer = document.getElementById("face-container");

const faceImages = [
  "/faces/astolfo.jpg",
  "/faces/bridget.jpg",
  "/faces/felix.jpg",
  "/faces/kirara.jpg",
  "/faces/osana.jpg",
  "/faces/venti.jpg",
];

let audioCtx;

function playCelebrationSoundLoop() {
  const music = new Audio("/bakudeku.mp3");

  music.volume = 1;
  music.loop = true;

  music.play();
}

function launchConfettiExplosion() {
  confetti({
    particleCount: 150,
    spread: 80,
    origin: { y: 0.6 }
  });
}
function rainFire() {
  const duration = 5000;
  const end = Date.now() + duration;

  const interval = setInterval(() => {
    if (Date.now() > end) {
      clearInterval(interval);
      return;
    }

    confetti({
      particleCount: 15,
      startVelocity: 50,
      gravity: 1.8,
      ticks: 300,

      angle: 90,

      origin: {
        x: Math.random(),
        y: -0.1
      },

      colors: [
        "#ff0000",
        "#ff3300",
        "#ff6600",
        "#ffaa00",
        "#ffff00"
      ],

      shapes: ["square"]
    });

  }, 100);
}
function launchConfettiForFiveMinutes() {
  const end = Date.now() + 300000;

  const interval = setInterval(() => {
    if (Date.now() > end) {
      clearInterval(interval);
      return;
    }

    confetti({
      particleCount: 25,
      spread: 100,
      startVelocity: 40,
      origin: {
        x: Math.random(),
        y: Math.random() * 0.5
      }
    });

  }, 250);
}

function spawnChaosFaces() {
  faceImages.forEach((src) => {
    const img = document.createElement("img");

    img.src = src;
    img.className = "flying-face";

    faceContainer.appendChild(img);

    img.onload = () => {
      let x = Math.random() * (window.innerWidth - img.width);
      let y = Math.random() * (window.innerHeight - img.height);

      let vx = (Math.random() - 0.5) * 40;
      let vy = (Math.random() - 0.5) * 40;

      const dvdSpeed = 2;

      let damping = true;

      setTimeout(() => {
        damping = false;

        vx = Math.sign(vx || 1) * dvdSpeed;
        vy = Math.sign(vy || 1) * dvdSpeed;
      }, 10000);

      function animate() {
        x += vx;
        y += vy;

        if (x <= 0 || x + img.width >= window.innerWidth) {
          vx *= -1;
        }

        if (y <= 0 || y + img.height >= window.innerHeight) {
          vy *= -1;
        }

        if (damping) {
          vx *= 0.998;
          vy *= 0.998;
        }

        img.style.transform =
          `translate(${x}px, ${y}px)`;

        requestAnimationFrame(animate);
      }

      animate();
    };
  });
}

envelopeWrapper.addEventListener("click", () => {
  envelopeWrapper.classList.add("hidden");
  partyContent.classList.remove("hidden");

  document.body.style.backgroundColor = "#121212";

  playCelebrationSoundLoop();

  launchConfettiExplosion();
  launchConfettiForFiveMinutes();

  spawnChaosFaces();
});

chaosBtn.addEventListener("click", () => {
  rainFire();
});