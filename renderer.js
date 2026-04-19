const cells = document.querySelectorAll(".cell");
const resetButton = document.getElementById("restart");

let currentPlayer = "X";

let board = ["", "", "", "", "", "", "", "", ""];

const wins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6],
];

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (board[index] !== "") return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    checkWinner();
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  });
});

function checkWinner() {
    for (let combo of wins) {
        let [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c])
            alert(`${board[a]} wins!`);
    }
}

function resetBoard() {
    board = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => cell.textContent = "");
    currentPlayer = "X";
}

resetButton.addEventListener("click", resetBoard);