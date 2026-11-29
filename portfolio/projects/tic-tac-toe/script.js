const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

// All the ways to win: rows, columns and diagonals
const winLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

let board = ["", "", "", "", "", "", "", "", ""];
let player = "X";
let gameOver = false;
let scores = { X: 0, O: 0, D: 0 };

function play(index) {
  if (gameOver || board[index] !== "") return;

  board[index] = player;
  cells[index].textContent = player;
  cells[index].classList.add(player.toLowerCase());

  const line = winLines.find(function (l) {
    return l.every(function (i) { return board[i] === player; });
  });

  if (line) {
    line.forEach(function (i) { cells[i].classList.add("win"); });
    finish(player, "Player " + player + " wins!");
  } else if (!board.includes("")) {
    finish("D", "It's a draw!");
  } else {
    player = player === "X" ? "O" : "X";
    statusText.textContent = "Player " + player + "'s turn";
  }
}

function finish(result, message) {
  gameOver = true;
  scores[result]++;
  statusText.textContent = message;
  showScores();
}

function showScores() {
  document.getElementById("scoreX").textContent = scores.X;
  document.getElementById("scoreO").textContent = scores.O;
  document.getElementById("scoreD").textContent = scores.D;
}

function newRound() {
  board = ["", "", "", "", "", "", "", "", ""];
  player = "X";
  gameOver = false;
  statusText.textContent = "Player X's turn";
  cells.forEach(function (cell) {
    cell.textContent = "";
    cell.className = "cell";
  });
}

cells.forEach(function (cell, index) {
  cell.addEventListener("click", function () { play(index); });
});

document.getElementById("newRound").addEventListener("click", newRound);
document.getElementById("resetAll").addEventListener("click", function () {
  scores = { X: 0, O: 0, D: 0 };
  showScores();
  newRound();
});
