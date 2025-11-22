const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const dialogue = document.getElementById("dialogue");

// Set canvas size
canvas.width = 800;
canvas.height = 600;

// Player object
const player = {
  x: 100,
  y: 100,
  width: 20,
  height: 20,
  speed: 5,
};

// NPC object (Grove Street Families member)
const npc = {
  x: 300,
  y: 200,
  width: 20,
  height: 20,
  dialogue: "Yo CJ, welcome back to Grove Street!",
};

// Environment objects (e.g., houses, trees)
const objects = [
  { x: 50, y: 50, width: 100, height: 100 }, // House
  { x: 200, y: 300, width: 50, height: 50 }, // Tree
  { x: 400, y: 100, width: 80, height: 80 }, // Another house
];

// Controls
const keys = {
  ArrowUp: false,
  ArrowDown: false,
  ArrowLeft: false,
  ArrowRight: false,
  w: false,
  s: false,
  a: false,
  d: false,
  e: false,
};

// Handle key events
document.addEventListener("keydown", (e) => {
  if (e.key in keys) {
    keys[e.key] = true;
  }
  if (e.key === "e" && isNearNPC()) {
    dialogue.style.display = "block";
    dialogue.textContent = npc.dialogue;
  }
});

document.addEventListener("keyup", (e) => {
  if (e.key in keys) {
    keys[e.key] = false;
  }
  if (e.key === "e") {
    dialogue.style.display = "none";
  }
});

// Check if player is near NPC
function isNearNPC() {
  const dx = player.x - npc.x;
  const dy = player.y - npc.y;
  return Math.sqrt(dx * dx + dy * dy) < 50;
}

// Collision detection
function checkCollision(newX, newY) {
  for (let obj of objects) {
    if (
      newX < obj.x + obj.width &&
      newX + player.width > obj.x &&
      newY < obj.y + obj.height &&
      newY + player.height > obj.y
    ) {
      return true;
    }
  }
  return false;
}

// Game loop
function gameLoop() {
  // Update player position
  let newX = player.x;
  let newY = player.y;

  if (keys.ArrowUp || keys.w) newY -= player.speed;
  if (keys.ArrowDown || keys.s) newY += player.speed;
  if (keys.ArrowLeft || keys.a) newX -= player.speed;
  if (keys.ArrowRight || keys.d) newX += player.speed;

  // Boundary and collision checks
  if (
    newX >= 0 &&
    newX + player.width <= canvas.width &&
    newY >= 0 &&
    newY + player.height <= canvas.height &&
    !checkCollision(newX, newY)
  ) {
    player.x = newX;
    player.y = newY;
  }

  // Clear canvas
  ctx.fillStyle = "#555"; // Street background
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw Grove Street (simple green path)
  ctx.fillStyle = "#0a0";
  ctx.fillRect(50, 50, 700, 500);

  // Draw environment objects
  objects.forEach((obj) => {
    ctx.fillStyle = obj.width > 50 ? "#666" : "#090"; // Houses or trees
    ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
  });

  // Draw player (CJ)
  ctx.fillStyle = "#f00";
  ctx.fillRect(player.x, player.y, player.width, player.height);

  // Draw NPC
  ctx.fillStyle = "#0f0";
  ctx.fillRect(npc.x, npc.y, npc.width, npc.height);

  requestAnimationFrame(gameLoop);
}

// Start game
gameLoop();
