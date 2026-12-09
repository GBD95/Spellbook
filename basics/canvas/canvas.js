/** @type {HTMLCanvasElement} */
const canvas = document.querySelector('#canvas')

/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth
canvas.height = window.innerHeight

// ============================
//          RECTANGLES
// ============================

// ctx.fillStyle = "red"
// ctx.fillRect(100, 100, 100, 100);

// ctx.fillStyle = "blue"
// ctx.fillRect(200, 200, 100, 100);

// ctx.fillStyle = "#fff"
// ctx.fillRect(300, 300, 100, 100);

// ctx.lineWidth = 5;
// ctx.strokeStyle = "red";
// ctx.strokeRect(400, 400, 100, 100);

// ctx.clearRect(110, 110, 80, 80);

// ctx.fillStyle = "#fff"
// ctx.font = '30px roboto'
// ctx.fillText('OVO JE TEKST', 800, 100);

// ctx.lineWidth = 1;
// ctx.strokeStyle = "#fff";
// ctx.strokeText("OVO JE DRUGI TEKST", 800, 200);

// ============================
//          PATH METHODS
// ============================


// Roof
ctx.beginPath();
ctx.strokeStyle = "#fff"
ctx.moveTo(100, 100);
ctx.lineTo(150, 200);
ctx.lineTo(50, 200);
ctx.closePath()
ctx.stroke();

// earth
ctx.beginPath();
ctx.strokeStyle = "#fff"
ctx.moveTo(0, 300);
ctx.lineTo(canvas.width, 300);
ctx.stroke();

// Mountain
ctx.beginPath();
ctx.strokeStyle = "#fff"
ctx.moveTo(400, 300);
ctx.lineTo(500, 50);
ctx.lineTo(600, 300);
ctx.stroke();

// House
ctx.beginPath();
ctx.strokeStyle = "#fff"
ctx.moveTo(50, 200);
ctx.lineTo(150, 200);
ctx.lineTo(150, 300);
ctx.lineTo(50, 300);
ctx.closePath();
ctx.stroke();

// Door
ctx.beginPath();
ctx.strokeStyle = "#fff"
ctx.moveTo(90, 300);
ctx.lineTo(110, 300);
ctx.lineTo(110, 260);
ctx.lineTo(90, 260);
ctx.closePath();
ctx.stroke();

const smileyCenterX = canvas.width / 2;
const smileyCenterY = canvas.height / 2;


ctx.beginPath();
ctx.strokeStyle = "#fff"
ctx.arc(smileyCenterX, smileyCenterY, 150, 0, Math.PI * 2);

ctx.moveTo(smileyCenterX - 30, smileyCenterY - 80)
ctx.arc(smileyCenterX - 80 ,smileyCenterY - 80 , 50, 0, Math.PI, true);

ctx.stroke()
