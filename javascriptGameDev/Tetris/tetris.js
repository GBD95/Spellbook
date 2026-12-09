/* ─────────────────────────────────────────────────────────────
   REČNIK IMENA — držati se dosledno kroz ceo fajl

   board                velika tabla, 20 × 10 brojeva
                        0 = prazno, 1–7 = boja zaustavljene kocke
                        postoji JEDNA u celoj igri

   shape                matrica oblika figure (2×2, 3×3 ili 4×4)
                        7 komada u SHAPES + rotirane kopije
                        NIJE tabla — nikad je ne zovi board

   piece                kutija sa tri stvari: { shape, x, y }
                        figura koja trenutno pada
                        NIJE upisana u board dok se ne zaustavi

   ─────────────────────────────────────────────────────────────
   KOORDINATE — dva odvojena sveta

   row, col             indeksi UNUTAR shape        (0–3)
                        "drugo polje u prvom redu MOJE figure"

   boardRow, boardCol   indeksi UNUTAR board        (0–19 / 0–9)

   x, y                 POZICIJA figure na tabli
                        piece.x = kolona, piece.y = red
                        (levi gornji ugao njene matrice)

   ─────────────────────────────────────────────────────────────
   MOST između svetova — jedino pravilo koje treba pamtiti

   boardRow = row + piece.y        row ide sa y   (oboje uspravno)
   boardCol = col + piece.x        col ide sa x   (oboje vodoravno)

   A odatle na ekran:
   piksel = boardCol * CELL_SIZE , boardRow * CELL_SIZE

   ─────────────────────────────────────────────────────────────
   PRISTUP POLJU — uvek prvo red, pa kolona

   board[boardRow][boardCol]       ne obrnuto
   shape[row][col]                 ne obrnuto
   ───────────────────────────────────────────────────────────── */


const boardCanvas = document.getElementById('boardCanvas');
const nextPieceCanvas = document.getElementById('next-piece');
const boardCtx = boardCanvas.getContext('2d');
const nextCtx = nextPieceCanvas.getContext('2d');

const scoreValue = document.getElementById('score-value');
let score = 0;

const COLS = 10;
const ROWS = 20;
const CELL_SIZE = 30;
const DROP_INTERVAL = 1000;
let lastTime = 0;
let dropCounter = 0
let gameOver = false;

const CANVAS_HEIGHT = boardCanvas.height = ROWS * CELL_SIZE;
const CANVAS_WIDTH = boardCanvas.width = COLS * CELL_SIZE;
const CANVAS_HEIGHT_SMALL = nextPieceCanvas.height = CELL_SIZE * 5;
const CANVAS_WIDTH_SMALL = nextPieceCanvas.width = CELL_SIZE * 5;



const COLORS = [null, 'cyan', "yellow", "purple", "green", "red", "blue", "orange"];
const SCORES = [0, 100, 300, 500, 800];

const SHAPES = [
  [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0], 
    [0, 0, 0, 0]
  ], 
  [
    [2, 2],
    [2, 2]
  ],
  [
    [0, 3, 0],
    [3, 3, 3],
    [0, 0, 0]
  ],
  [
    [0, 4, 4],
    [4, 4, 0],
    [0, 0, 0]
  ],
  [
    [5, 5, 0],
    [0, 5, 5],
    [0, 0, 0]
  ],
  [
    [6, 0, 0],
    [6, 6, 6],
    [0, 0, 0]
  ],
  [
    [0, 0, 7],
    [7, 7, 7],
    [0, 0, 0]
  ]
];


const randomPiece = () => {
  let randomIndex = Math.floor(Math.random() * SHAPES.length);
  let piece = {x: Math.floor((COLS - SHAPES[randomIndex].length) / 2), y: 0, shape: SHAPES[randomIndex]}
  return piece
}
let piece = randomPiece();
let next = randomPiece();

const makeBoard = () => {
  let arr = [];

  for (let i = 0; i < ROWS; i++) {
    arr[i] = [];
    for (let j = 0; j < COLS; j++) {
      arr[i][j] = 0;
    }
  }
  
  return arr;
}
const board = makeBoard()


const drawBoard = () => {
  boardCtx.clearRect(0 , 0 , CANVAS_WIDTH, CANVAS_HEIGHT);
  for (let boardRow = 0; boardRow < ROWS; boardRow++) {
    for (let boardCol = 0; boardCol < COLS; boardCol++) {

      if (board[boardRow][boardCol] !== 0 ) {
        boardCtx.strokeStyle = '#fff';
        boardCtx.strokeRect(boardCol * CELL_SIZE, boardRow * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        boardCtx.fillStyle = COLORS[board[boardRow][boardCol]];
        boardCtx.fillRect(boardCol * CELL_SIZE, boardRow * CELL_SIZE, CELL_SIZE, CELL_SIZE)
      }
    }
  }
}

const drawPiece = () => {
  for (let row = 0; row < piece.shape.length; row++) {
    for (let col = 0; col < piece.shape[row].length; col++) {
      if (piece.shape[row][col] !== 0 ) {
        boardCtx.fillStyle = COLORS[piece.shape[row][col]];
        boardCtx.fillRect((piece.x + col) * CELL_SIZE, (piece.y + row) * CELL_SIZE, CELL_SIZE, CELL_SIZE)
        boardCtx.strokeStyle = '#000220';
        boardCtx.strokeRect((piece.x + col) * CELL_SIZE, (piece.y + row) * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        
      }
    }
  }
}

const drawNext = () => {
  nextCtx.clearRect(0 , 0 , CANVAS_WIDTH_SMALL, CANVAS_HEIGHT_SMALL);
  for (let row = 0; row < next.shape.length; row++) {
    for (let col = 0; col < next.shape[row].length; col++) {
      if (next.shape[row][col] !== 0 ) {
        nextCtx.fillStyle = COLORS[next.shape[row][col]];
        nextCtx.fillRect((col + 1) * CELL_SIZE, (row + 1) * CELL_SIZE, CELL_SIZE, CELL_SIZE)
        nextCtx.strokeStyle = '#000220';
        nextCtx.strokeRect((col + 1)  * CELL_SIZE, (row + 1) * CELL_SIZE, CELL_SIZE, CELL_SIZE);
      }
    }
  }
};

const collides = (shape, x, y) => {
  for (let row = 0; row < shape.length; row++) {
    for (let col = 0; col < shape[row].length; col++) {
      if (shape[row][col] !== 0 ) {
        let boardRow = row + y;
        let boardCol = col + x
        if (boardCol < 0 || boardCol >= COLS || boardRow >= ROWS || board[boardRow][boardCol]) {
          return true;
        }
      }
    }
  }
  return false;
}

const lock = () => {
  // const log = [];
  for (let row = 0; row < piece.shape.length; row++) {
    for (let col = 0; col < piece.shape[row].length; col++) {
      if (piece.shape[row][col] !== 0) {
  
        let boardRow = row + piece.y;
        let boardCol = col + piece.x;

        board[boardRow][boardCol] = piece.shape[row][col]
      }
    }
  }
  // console.table(log);
};

const spawn = () => {
  piece = next;
  next = randomPiece();
  if (collides(piece.shape, piece.x, piece.y)) {
    gameOver = true
  }

}

const draw = () => {
  drawBoard();
  drawPiece();
  drawNext();
}

document.addEventListener("keydown", (e) => {
  if (gameOver) {
    return
  }
  switch (e.key) {
    case "ArrowDown":
      e.preventDefault()
      drop()
      break;
    case "ArrowLeft":
      e.preventDefault()
      if (!collides(piece.shape, piece.x - 1, piece.y)) {
        piece.x --;
      }
      break;
    case "ArrowRight":
      e.preventDefault()
      if (!collides(piece.shape, piece.x + 1, piece.y)) {
        piece.x ++;
      }   
      break;
    case "ArrowUp":
      e.preventDefault()
      let rotated = rotate(piece.shape)
      if (!collides(rotated, piece.x, piece.y)) {
        piece.shape = rotated;
      }  
      break;
  }
})

const rotate = (shape) => {
  let arr = [];

  for (let row = 0; row < shape.length; row++) {
    arr[row] = [];
    for (let col = 0; col < shape.length; col++) {
      arr[row][col] = shape[col][row];
    }
  }

  for (let row = 0; row < arr.length; row++) {
    arr[row].reverse()
  }
  
  return arr;
}

const drop = () => {
  if (!collides(piece.shape, piece.x, piece.y + 1)) {
    piece.y ++;
  } else {
    lock();
    let clearedLines = clearLines();
    score += SCORES[clearedLines];
    scoreValue.textContent = score
    spawn();
  }
  dropCounter = 0
}

const update = (time = 0) => {
  if (gameOver) {
    draw();
    boardCtx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    boardCtx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
    boardCtx.font = '30px monospace'
    boardCtx.fillStyle = '#fff';
    boardCtx.textAlign = "center";
    boardCtx.fillText(`GameOver`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
    return
  }
  let deltaTime = time - lastTime;
  lastTime = time;
  dropCounter += deltaTime;

  if (dropCounter > DROP_INTERVAL) {
    drop()
  }
  draw()
  requestAnimationFrame(update)
}

const clearLines = () => {
  let numberOfDeletedRows = 0;
  for (let row = ROWS - 1; row >= 0 ; row--) {
    let newRow = Array(COLS).fill(0)
    if (!board[row].includes(0)) {
      board.splice(row, 1)
      row++
      numberOfDeletedRows++
      board.unshift(newRow)
    }
  }
  return numberOfDeletedRows
}
update();

