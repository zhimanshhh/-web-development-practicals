// ---------- Feature 1: a knight you can move on a chessboard ----------

const board = document.getElementById("board");
const boardMessage = document.getElementById("board-message");
const squares = [];

// Rows and columns are numbered 0 to 7. The knight starts on g1.
let knightRow = 7;
let knightCol = 6;
let moves = 0;

// A knight moves 2 squares one way and 1 square the other way (L shape)
function isKnightMove(row, col) {
  const rowStep = Math.abs(row - knightRow);
  const colStep = Math.abs(col - knightCol);
  return (rowStep === 2 && colStep === 1) || (rowStep === 1 && colStep === 2);
}

// Turns row and column numbers into chess names such as f3
function squareName(row, col) {
  return "abcdefgh"[col] + (8 - row);
}

// Shows the knight and the dots in their current places
function updateBoard() {
  for (let i = 0; i < 64; i++) {
    const row = Math.floor(i / 8);
    const col = i % 8;
    const hasKnight = row === knightRow && col === knightCol;

    squares[i].textContent = hasKnight ? "\u265E" : "";
    squares[i].classList.toggle("can-move", isKnightMove(row, col));
    squares[i].setAttribute("aria-label", squareName(row, col) + (hasKnight ? ", knight" : ""));
  }
}

function moveKnight(row, col) {
  if (!isKnightMove(row, col)) {
    boardMessage.textContent = "A knight can't jump there. Pick a square with a dot.";
    return;
  }

  knightRow = row;
  knightCol = col;
  moves = moves + 1;
  boardMessage.textContent = "Knight to " + squareName(row, col) + ". Moves made: " + moves;
  updateBoard();
}

// Create the 64 squares once
for (let i = 0; i < 64; i++) {
  const row = Math.floor(i / 8);
  const col = i % 8;
  const square = document.createElement("button");

  square.type = "button";
  square.className = (row + col) % 2 === 0 ? "light" : "dark";
  square.addEventListener("click", function () {
    moveKnight(row, col);
  });

  board.appendChild(square);
  squares.push(square);
}

updateBoard();

// ---------- Feature 2: a button that displays a message ----------

const helloButton = document.getElementById("hello-button");
const helloMessage = document.getElementById("hello-message");

helloButton.addEventListener("click", function () {
  helloMessage.textContent = "Hello! Thanks for visiting my portfolio.";
});
