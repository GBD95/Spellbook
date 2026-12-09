/** @type {HTMLCanvasElement} */
const canvas = document.querySelector('#canvas')

/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext('2d');

const canvasWidth = canvas.width = self.innerWidth
const canvasHeight = canvas.height = self.innerHeight

const ballCenterX = canvas.width / 2
const ballCenterY = canvas.height / 2

const ball = {
  x: ballCenterX,
  y: ballCenterY,
  r: 8,
  dx: 0,
  dy: 4,
  
}

const player1 = {
  x: 0 + 20,
  y: ((canvas.height / 2) - 50),
  w: 10,
  h: 100,
  dx: 0,
  dy: 0,
  speed: 5,
  score: 0
}

const player2 = {
  x: canvas.width - 30,
  y: ((canvas.height / 2) - 50),
  w: 10,
  h: 100,
  dx: 0,
  dy: 2,
  speed: 5,
  score: 0
}

const drawBall = () => {
  ctx.beginPath()
  ctx.fillStyle = '#fff'
  ctx.strokeStyle = "#fff"
  ctx.moveTo(ball.x, ball.y)
  ctx.arc(ball.x , ball.y , ball.r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
}

const drawPlayer1 = () => {
  ctx.fillRect(player1.x, player1.y, player1.w, player1.h)
}

const drawPlayer2 = () => {
  ctx.fillRect(player2.x, player2.y, player2.w, player2.h)
}


const moveBall = () => {
  ball.x += ball.dx
  ball.y += ball.dy
}

const ballCollision = () => {
  if (ball.y - ball.r < 0 || ball.y + ball.r > canvasHeight) {
    ball.dy *= -1
  }
};


const update = () => {
  ctx.clearRect(0 ,0, canvasWidth, canvasHeight )
  drawBall();
  drawPlayer1();
  drawPlayer2();
  moveBall();
  ballCollision();

  requestAnimationFrame(update)
}

update()