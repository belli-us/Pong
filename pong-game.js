const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const scoreEl = document.querySelector('#score');
const statusEl = document.querySelector('#status');
const startBtn = document.querySelector('#start-btn');

const game = {
  running: false,
  score: 0,
  paddle: {
    width: 90,
    height: 12,
    x: (canvas.width - 90) / 2,
    speed: 6,
    vx: 0,
  },
  ball: {
    r: 8,
    x: canvas.width / 2,
    y: canvas.height / 2,
    vx: 3,
    vy: -3,
  },
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function resetState() {
  game.running = false;
  game.score = 0;
  game.paddle.x = (canvas.width - game.paddle.width) / 2;
  game.paddle.vx = 0;
  game.ball.x = canvas.width / 2;
  game.ball.y = canvas.height / 2;
  game.ball.vx = 3;
  game.ball.vy = -3;
  scoreEl.textContent = '0';
  statusEl.textContent = 'Press Start to play';
  startBtn.textContent = 'Start';
  draw();
}

function startGame() {
  resetState();
  game.running = true;
  statusEl.textContent = 'Keep the ball in play';
  startBtn.textContent = 'Restart';
  requestAnimationFrame(loop);
}

function drawPaddle() {
  ctx.fillStyle = '#dbe6ff';
  ctx.fillRect(game.paddle.x, canvas.height - game.paddle.height - 10, game.paddle.width, game.paddle.height);
}

function drawBall() {
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(game.ball.x, game.ball.y, game.ball.r, 0, Math.PI * 2);
  ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPaddle();
  drawBall();
}

function update() {
  game.paddle.x = clamp(game.paddle.x + game.paddle.vx, 0, canvas.width - game.paddle.width);

  game.ball.x += game.ball.vx;
  game.ball.y += game.ball.vy;

  if (game.ball.x - game.ball.r <= 0 || game.ball.x + game.ball.r >= canvas.width) {
    game.ball.vx *= -1;
  }
  if (game.ball.y - game.ball.r <= 0) {
    game.ball.vy *= -1;
  }

  const paddleTop = canvas.height - game.paddle.height - 10;
  const paddleBottom = paddleTop + game.paddle.height;
  const paddleLeft = game.paddle.x;
  const paddleRight = game.paddle.x + game.paddle.width;

  if (
    game.ball.y + game.ball.r >= paddleTop &&
    game.ball.y - game.ball.r <= paddleBottom &&
    game.ball.x >= paddleLeft &&
    game.ball.x <= paddleRight &&
    game.ball.vy > 0
  ) {
    game.ball.y = paddleTop - game.ball.r;
    game.ball.vy *= -1;
    game.score += 1;
    scoreEl.textContent = String(game.score);
  }

  if (game.ball.y - game.ball.r > canvas.height) {
    game.running = false;
    statusEl.textContent = `Game over. Final score: ${game.score}`;
  }
}

function loop() {
  if (!game.running) {
    draw();
    return;
  }
  update();
  draw();
  requestAnimationFrame(loop);
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    game.paddle.vx = -game.paddle.speed;
  } else if (event.key === 'ArrowRight') {
    game.paddle.vx = game.paddle.speed;
  }
});

document.addEventListener('keyup', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    game.paddle.vx = 0;
  }
});

startBtn.addEventListener('click', startGame);

resetState();
