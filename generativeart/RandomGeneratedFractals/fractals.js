const canvas = document.querySelector("#canvas1");
const generateButton = document.querySelector('#generate-button');
const ctx = canvas.getContext("2d");

const SIZE = 800;

canvas.height = SIZE;
canvas.width = SIZE;
ctx.strokeStyle = "rgb(255, 255, 255)";
ctx.lineWidth = 1;


const generate = () => {
  let sides = Math.floor(Math.random() * 10) + 3;
  let level = Math.floor(Math.random() * 10) + 1;
  let rotation = Math.random() * 2 * Math.PI;


  ctx.clearRect(0, 0, SIZE, SIZE)
  drawFractal(sides, level, rotation);
}

generateButton.addEventListener('click', generate);

let drawFractal = (sides, level, rotation) => {
  ctx.save()
  ctx.translate(SIZE/2, SIZE/2);
  for (let i = 0; i < sides; i++) {
    
    drawBranch(level, rotation)
    ctx.rotate(Math.PI * 2 / sides);
  }
  ctx.restore()
}

let drawBranch = (level, rotation) => {
  if (level > 10) return;
  const branchSize = 50 + level * 10;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(branchSize, 0);
  ctx.stroke();

  ctx.save();

  ctx.translate(branchSize, 0);
  ctx.scale(0.7, 0.7);

  ctx.save();
  ctx.rotate(rotation);
  drawBranch (level + 1, rotation)
  ctx.restore()

  ctx.save()
  ctx.rotate(-rotation);
  drawBranch (level + 1, rotation)
  ctx.restore()

  ctx.restore()
}

generate();

