// Check if placing the current move leads to a 4 in a row win on a 4*4 board
export const isWinner = (gameBoard, currentMove, currentPlayer) => {
  let board = [...gameBoard];
  board[currentMove] = currentPlayer;
  const winelines = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [8, 9, 10, 11],
    [12, 13, 14, 15],
    [0, 4, 8, 12],
    [1, 5, 9, 13],
    [2, 6, 10, 14],
    [3, 7, 11, 15],
    [0, 5, 10, 15],
    [3, 6, 9, 12],
  ];
  for (let i = 0; i < winelines.length; i++) {
    const [c1, c2, c3, c4] = winelines[i];
    if (
      board[c1] > 0 &&
      board[c1] === board[c2] &&
      board[c2] === board[c3] &&
      board[c3] === board[c4]
    ) {
      return true;
    }
  }

  return false;
};

// No one Won, after applying the current move, checks if the board has no empty cells left
export const isDraw = (gameBoard, currentMove, currentPlayer) => {
  let board = [...gameBoard];
  board[currentMove] = currentPlayer;

  let count = board.reduce((n, x) => n + (x === 0), 0);
  console.log(`current ${count}`);
  return count === 0;
};

// Suggest from computer,picks a random valid (empty) cell for the computer to play
export const getComputerMove = (gameBoard) => {
  let validMove = [];
  for (let i = 0; i < gameBoard.length; i++) {
    if (gameBoard[i] === 0) {
      validMove.push(i);
    }
  }
  let rndMove = Math.floor(Math.random() * validMove.length);
  return validMove[rndMove];
};

// Scans rows,columns,diagonals to find any "three in a row + one empty" pattern and return the empty cell index to win or block
const getPosition = (gameBoard, moveChecks) => {
  for (let check = 0; check < moveChecks.length; check++) {
    for (let i = 0; i < moveChecks[check].max; i += moveChecks[check].step) {
      let series =
        gameBoard[i + moveChecks[check].indexes[0]].toString() +
        gameBoard[i + moveChecks[check].indexes[1]].toString() +
        gameBoard[i + moveChecks[check].indexes[2]].toString() +
        gameBoard[i + moveChecks[check].indexes[3]].toString();
      switch (series) {
        case "1110":
        case "2220":
          return i + moveChecks[check].indexes[3];
        case "1101":
        case "2202":
          return i + moveChecks[check].indexes[2];
        case "1011":
        case "2022":
          return i + moveChecks[check].indexes[1];
        case "0111":
        case "0222":
          return i + moveChecks[check].indexes[0];
        default:
      }
    }
  }
  return -1;
};

// Tries to find immediate winning move ( columns,rows, diagonals) if none found falls back to a random valid move
export const getRandomComputerGame = (gameBoard) => {
  let moveChecks = [
    {
      indexes: [0, 4, 8, 12],
      max: 4,
      step: 1,
    },
    {
      indexes: [0, 1, 2, 3],
      max: 16,
      step: 4,
    },
    {
      indexes: [0, 5, 10, 15],
      max: 16,
      step: 16,
    },
    {
      indexes: [3, 6, 9, 12],
      max: 16,
      step: 16,
    },
  ];
  let position = getPosition(gameBoard, moveChecks);
  if (position > -1) return position;
  return getComputerMove(gameBoard);
};
