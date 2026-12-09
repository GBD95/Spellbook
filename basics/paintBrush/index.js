/** @type {HTMLCanvasElement} */
const canvas = document.querySelector('#canvas')

/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext('2d');

const clearBtn = document.querySelector('#clearBtn')
const colorBtn = document.querySelector('#colorBtn')
const sizeBtn = document.querySelector('#sizeBtn')

canvas.width = self.innerWidth
canvas.height = self.innerHeight


let isDrawing = false;
let brushColor = "white"
let brushSize = 10;

clearBtn.addEventListener('click', () => {
	ctx.clearRect(0, 0, canvas.width, canvas.height)
})

colorBtn.addEventListener('change', (e) => {
	brushColor = e.target.value;
})

sizeBtn.addEventListener('input', (e) => {
	brushSize = +e.target.value;
	console.log(e.target.value)
})

window.addEventListener('resize', () => {
	canvas.width = self.innerWidth
	canvas.height = self.innerHeight
});

const mouse = {
		x: undefined,
		y: undefined
}

canvas.addEventListener('pointerdown', (e) => {
	isDrawing = true;
	mouse.x = e.x;
	mouse.y = e.y;
	drawCircle(mouse.x, mouse.y)
})

canvas.addEventListener('pointermove', (e) => {
	if (isDrawing === true) {
		mouse.x = e.x;
		mouse.y = e.y;
		drawCircle(mouse.x, mouse.y)
	}
})

window.addEventListener('pointerup', (e) => {
	isDrawing = false;
})

const drawCircle = (x, y) => {
	ctx.fillStyle = brushColor
	ctx.beginPath();
	ctx.arc(x, y, brushSize, 0, Math.PI * 2);
	ctx.fill();
}

