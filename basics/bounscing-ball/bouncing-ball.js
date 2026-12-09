/** @type {HTMLCanvasElement} */
const canvas = document.querySelector('#canvas')

/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext('2d');

canvas.width = self.innerWidth
canvas.height = self.innerHeight

const ballCenterX = canvas.width / 2
const ballCenterY = canvas.height / 2

const ball = {
    x: ballCenterX,
    y: ballCenterY,
    r: 8,
    dx: 10,
    dy: 4,
}

const player = {
    x: 500,
    y: canvas.height - 50,
    w: 100,
    h: 10,
    dx: 0,
    dy: 0,
    speed: 5
}

const drawBall = () => {
    ctx.beginPath();
    ctx.strokeStyle = "#fff"
    ctx.fillStyle = "#fff"
    ctx.moveTo(ball.x, ball.y)
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
};

const drawPlayer = () => {
    ctx.fillStyle = "#fff"
    ctx.fillRect(player.x, player.y, player.w, player.h);
}

const keydown = (e) => {
    if (e.key === 'ArrowRight') {
        moveRightPlayer()
    } else if (e.key === 'ArrowLeft'){
        moveLeftPlayer()
    }
}

const keyup = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        player.dx = 0
    }
}

const moveBall = () => {
    ball.x += ball.dx
    ball.y += ball.dy
}

const detectWallBall = () => {
	if (ball.x + ball.r > canvas.width || ball.x - ball.r < 0) {
			ball.dx *= -1
	}

	if ( ball.y + ball.r > canvas.height || ball.y - ball.r < 0) {
			ball.dy *= -1
	}
}

const movePlayer = () => {
    player.x += player.dx
};

const moveRightPlayer = () => {
    player.dx = player.speed
}

const moveLeftPlayer = () => {
    player.dx = -player.speed
}

const detectWallsPlayer = () => {
    if(player.x < 0) {
        player.x = 0
    } else if (player.x + player.w > canvas.width) {
        player.x = canvas.width - player.w
    };
}

const collisionBallwithPlayer = () => {

	const ballLeft = ball.x - ball.r;
	const ballRight = ball.x + ball.r;
	const playerLeft = player.x;
	const playerRight = player.x + player.w;

	const ballTop = ball.y - ball.r;
	const ballBottom = ball.y + ball.r;
	const playerTop = player.y;
	const playerBottom = player.y + player.h;
	

	const separatedX = ballRight < playerLeft || ballLeft > playerRight;
	const separatedY = ballBottom < playerTop || ballTop > playerBottom;
	const isBallFalling = ball.dy > 0;

	if ( !separatedX && !separatedY && isBallFalling) {
		ball.dy *= -1
	}
}

const update = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    drawBall();
    drawPlayer();
    moveBall();
    movePlayer();
    detectWallsPlayer();
    detectWallBall();
    collisionBallwithPlayer()

    
    requestAnimationFrame(update);
}

document.addEventListener('keydown', keydown);
document.addEventListener('keyup', keyup);

update()