let rightHeld = false;
let leftHeld = false;
let score = 0;
let gameOver = false;
let speed = 5;
let hasShield = false;
let started = false;
let bestScore = Number(localStorage.getItem("best"));
const bestBox = document.getElementById("best");
const leftbtn = document.getElementById("leftbtn");
const rightbtn = document.getElementById("rightbtn");
const startscreen = document.getElementById("startscreen");
const startbtn = document.getElementById("startbtn");
const musicSound = document.getElementById("musicSound");
const powerupSound = document.getElementById("powerupSound");
const gameoverSound = document.getElementById("gameoverSound");
const powerupEl = document.getElementById("powerup");
const gameOverBox = document.getElementById("gameover");
const gameArea = document.getElementById("game");
let playerTop = gameArea.clientHeight - 200;
let playerLeft = gameArea.clientWidth / 2 - 25;
const restartBtn = document.getElementById("restart");
const scoreBox = document.getElementById("score");
const player = document.getElementById("player");
const block = document.getElementById("block");
const block2 = document.getElementById("block2");
const block3 = document.getElementById("block3");
const block4 = document.getElementById("block4");
const block5 = document.getElementById("block5");
const blocks = [
  {
    el: block,
    x: 300,
    y: 0,
    spd: 1.2,
    color: "#ff3b30",
    rot: 0,
    rotSpd: 1,
    img: "images/meteor1.png",
  },
  {
    el: block2,
    x: 100,
    y: -300,
    spd: 1.0,
    color: "#ff9500",
    rot: 0,
    rotSpd: -1.5,
    img: "images/meteor2.png",
  },
  {
    el: block3,
    x: 200,
    y: -500,
    spd: 1.3,
    color: "#ff2d78",
    rot: 0,
    rotSpd: 2,
    img: "images/meteor3.png",
  },
  {
    el: block4,
    x: 400,
    y: -800,
    spd: 1.1,
    color: "#af52de",
    rot: 0,
    rotSpd: -2,
    img: "images/meteor4.png",
  },

  {
    el: block5,
    x: 230,
    y: -100,
    spd: 1.4,
    color: "#fbbf24",
    rot: 0,
    rotSpd: -3,
    img: "images/meteor4.png",
  },
];
let powerup = { el: powerupEl, x: 200, y: -2000, spd: 0.5 };
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    rightHeld = true;
  }
  if (e.key === "ArrowLeft") {
    leftHeld = true;
  }
});
document.addEventListener("keyup", (e) => {
  if (e.key === "ArrowRight") {
    rightHeld = false;
  }
  if (e.key === "ArrowLeft") {
    leftHeld = false;
  }
});
restartBtn.addEventListener("click", () => {
  gameOver = false;
  score = 0;
  gameOverBox.style.display = "none";
  scoreBox.textContent = score;
  playerLeft = gameArea.clientWidth / 2 - 25;
  speed = 5;
  hasShield = false;
  powerup.y = -Math.random() * 3000;
  powerup.el.style.top = powerup.y + "px";
  for (const b of blocks) {
    b.y = -Math.floor(Math.random() * 600);
    b.x = Math.floor(Math.random() * (gameArea.clientWidth - 50));
    b.el.style.top = b.y + "px";
    b.el.style.left = b.x + "px";
  }
});
leftbtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  leftHeld = true;
});
leftbtn.addEventListener("touchend", () => {
  leftHeld = false;
});

rightbtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  rightHeld = true;
});
rightbtn.addEventListener("touchend", () => {
  rightHeld = false;
});
startbtn.addEventListener("click", () => {
  started = true;
  startscreen.style.display = "none";
  musicSound.volume = 0.3;
  musicSound.play();
});
for (const b of blocks) {
  b.el.style.left = b.x + "px";
  b.el.style.top = b.y + "px";
  b.el.style.backgroundImage = "url('" + b.img + "')";
  b.el.style.filter = "drop-shadow(0 0 12px " + b.color + ")";
}
powerup.el.style.left = powerup.x + "px";
player.style.left = playerLeft + "px";
player.style.top = playerTop + "px";
bestBox.textContent = "Best: " + bestScore;

const stars = [];
for (let i = 0; i < 30; i++) {
  const star = document.createElement("div");
  const y = Math.random() * gameArea.clientHeight;
  star.className = "star";
  star.style.left = Math.random() * gameArea.clientWidth + "px";
  star.style.top = y + "px";
  gameArea.appendChild(star);
  stars.push({ el: star, y: y, spd: Math.random() * 0.5 + 0.2 });
}
const gameLoop = setInterval(() => {
  if (started === false) {
    return;
  }
  if (gameOver) {
    return;
  }
  playerTop = gameArea.clientHeight - 200;
  player.style.top = playerTop + "px";
  if (
    Math.abs(powerup.y - playerTop) < 40 &&
    Math.abs(powerup.x - playerLeft) < 40
  ) {
    powerupSound.currentTime = 0;
    powerupSound.play();
    hasShield = true;
    powerup.y = -3000;
  }
  powerup.y += speed * powerup.spd;
  powerup.el.style.top = powerup.y + "px";
  if (powerup.y > gameArea.clientHeight) {
    powerup.y = -Math.random() * 3000;
    powerup.x = Math.random() * (gameArea.clientWidth - 30);
    powerup.el.style.left = powerup.x + "px";
  }
  for (const b of blocks) {
    b.y += speed * b.spd;
    b.el.style.top = b.y + "px";
    b.rot += b.rotSpd;
    b.el.style.transform = "rotate(" + b.rot + "deg)";
    if (b.y > gameArea.clientHeight) {
      b.y = -Math.floor(Math.random() * 400);
      b.x = Math.floor(Math.random() * (gameArea.clientWidth - 50));
      b.el.style.left = b.x + "px";
      score += 1;
      speed += 0.3;
      scoreBox.textContent = score;
    }
    if (Math.abs(b.y - playerTop) < 30 && Math.abs(b.x - playerLeft) < 35) {
      if (hasShield) {
        hasShield = false;
        b.y = -500;
      } else {
        gameoverSound.currentTime = 0;
        gameoverSound.play();
        gameOver = true;
        gameOverBox.style.display = "block";
        gameOverBox.textContent = `Game Over You dodged ${score} blocks`;
        if (score > bestScore) {
          bestScore = score;
          localStorage.setItem("best", bestScore);
          bestBox.textContent = "Best: " + bestScore;
        }
      }
    }
  }
  for (const s of stars) {
    s.y += s.spd;
    s.el.style.top = s.y + "px";
    if (s.y > gameArea.clientHeight) {
      s.y = 0;
    }
  }
  if (speed > 15) {
    speed = 15;
  }
  if (rightHeld === true) {
    playerLeft += 5;
  }
  if (leftHeld === true) {
    playerLeft -= 5;
  }

  if (playerLeft < 0) {
    playerLeft = 0;
  }
  if (playerLeft > gameArea.clientWidth - 50) {
    playerLeft = gameArea.clientWidth - 50;
  }
  player.style.left = playerLeft + "px";
  if (hasShield) {
    player.style.filter =
      "drop-shadow(0 0 15px #22d3ee) drop-shadow(0 0 25px #ffd700)";
  } else {
    player.style.filter = "drop-shadow(0 0 15px #506b6f)";
  }
}, 20);
