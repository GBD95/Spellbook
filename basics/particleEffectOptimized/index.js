/** @type {HTMLCanvasElement} */
const canvas = document.querySelector('#canvas')

/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext('2d');

canvas.width = self.innerWidth
canvas.height = self.innerHeight
let particalArr = [];
let hue = 0;

window.addEventListener('resize', () => {
	canvas.width = self.innerWidth
	canvas.height = self.innerHeight
});

const mouse = {
		x: undefined,
		y: undefined
}

// canvas.addEventListener('click', (e) => {
// 	mouse.x = e.x;
// 	mouse.y = e.y;
// 	for (let i = 0; i < 10; i++) {
// 		particalArr.push(new Particals())	
// 	}
// })

// canvas.addEventListener('mousemove', (e) => {
// 	mouse.x = e.x;
// 	mouse.y = e.y;
// 	for (let i = 0; i < 10; i++) {
// 		particalArr.push(new Particals())	
// 	}
// })

class Particals {
	constructor() {
		// this.x = mouse.x;
		// this.y = mouse.y;
		this.x = Math.random() * canvas.width;
		this.y = Math.random() * canvas.height;
		this.size =  Math.random() * 5 + 1;
		this.speedX = Math.random() * 3 - 1.5;
		this.speedY = Math.random() * 3 - 1.5;
		this.color = `hsl(${hue}, 100%, 50%)`
	}
	update(){
		this.x += this.speedX;
		this.y += this.speedY;
		
		// if (this.size > 0.2) {
		// 	this.size -= 0.1;
		// }
		const rightWall = this.x + this.size > canvas.width
		const leftWall = this.x - this.size < 0
		const topWall = this.y - this.size < 0
		const bottomWall = this.y + this.size > canvas.height

		if ( leftWall || rightWall) {
			this.speedX *= -1
		}

		if ( topWall || bottomWall) {
			this.speedY *= -1
		} 
	}
	draw(){
		ctx.fillStyle = this.color
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
		ctx.fill();
	}
}

const init = () => {
	for (let i = 0; i < 300; i++) {
		particalArr.push(new Particals())	
	}
	
}


const animate = () => {
	ctx.clearRect(0, 0, canvas.width, canvas.height);
	// ctx.fillStyle = 'rgba(0, 0, 0, 0.02)'
	// ctx.fillRect(0, 0, canvas.width, canvas.height)

	for (let i = 0; i < particalArr.length; i++) {
		particalArr[i].draw()
		particalArr[i].update()

		for (let j = i; j < particalArr.length; j++) {
			// Ovde ide pitagorina teorema hocemo da izracunamo distancu izmedju 2 particla
			let dx = particalArr[i].x - particalArr[j].x
			let dy = particalArr[i].y - particalArr[j].y
			// Klasika pitagorina koren is x^2 + y^2
			const distance = Math.sqrt(dx * dx + dy * dy)

			if (distance < 20) {
				ctx.beginPath()
				ctx.strokeStyle = particalArr[i].color;
				ctx.lineWidth = particalArr[i].size / 2;
				ctx.moveTo(particalArr[i].x, particalArr[i].y)
				ctx.lineTo(particalArr[j].x, particalArr[j].y)
				ctx.stroke();
			}
		}

		// if(particalArr[i].size <= 0.3) {
		// 	particalArr.splice(i, 1)
		// 	i--
		// }

		console.log(particalArr.length);
		
	}
	hue += 2;
	requestAnimationFrame(animate);
}

init()
animate()