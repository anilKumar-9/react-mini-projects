import { useState } from "react";

/*
  Function to calculate the winner
  It checks all possible winning combinations
*/
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], // rows
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6], // columns
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8], // diagonals
    [2, 4, 6],
  ];

  // Loop through every winning combination
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];

    // Check if all 3 squares contain same value
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  // No winner found
  return null;
}

/*
  Single Square Component
  Reusable button for every box
*/
function Square({ value, onSquareClick }) {
  return (
    <button
      className="
        w-24 h-24
        border-2 border-gray-500
        text-4xl font-bold
        flex items-center justify-center
        bg-gray-800
        hover:bg-gray-700
        transition duration-200
      "
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

/*
  Board Component
  Responsible for:
  - Rendering all squares
  - Handling square click
  - Showing game status
*/
function Board({ xIsNext, squares, onPlay, onReset }) {
  /*
    Handles click on square
  */
  function handleClick(i) {
    // Prevent clicking if:
    // 1. Square already filled
    // 2. Winner already exists
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    // Create copy of squares array
    // NEVER mutate state directly
    const nextSquares = squares.slice();

    // Put X or O
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }

    // Send updated board to parent component
    onPlay(nextSquares);
  }

  // Check winner
  const winner = calculateWinner(squares);

  /*
    Check draw condition
    - Every square filled
    - No winner
  */
  const isDraw = squares.every((square) => square !== null) && !winner;

  // Status message
  let status;

  if (winner) {
    status = `🎉 Winner: ${winner}`;
  } else if (isDraw) {
    status = "🤝 Match Draw!";
  } else {
    status = `Next Player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center p-5">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl text-center">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-white mb-6">Tic Tac Toe</h1>

        {/* Game Status */}
        <div className="text-xl text-yellow-400 font-semibold mb-6">
          {status}
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-3 gap-2">
          <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
          <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
          <Square value={squares[2]} onSquareClick={() => handleClick(2)} />

          <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
          <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
          <Square value={squares[5]} onSquareClick={() => handleClick(5)} />

          <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
          <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
          <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
        </div>

        {/* Reset Button */}
        <button
          onClick={onReset}
          className="
            mt-6
            px-6 py-3
            bg-blue-600
            hover:bg-blue-700
            text-white
            font-semibold
            rounded-lg
            transition duration-200
          "
        >
          Reset Game
        </button>
      </div>
    </div>
  );
}

/*
  Main Game Component
  Stores:
  - History
  - Current Player
*/
export default function Game() {
  // Track whose turn it is
  const [xIsNext, setXIsNext] = useState(true);

  // History stores every board state
  const [history, setHistory] = useState([Array(9).fill(null)]);

  // Get latest board state
  const currentSquares = history[history.length - 1];

  /*
    Called whenever player makes move
  */
  function handlePlay(nextSquares) {
    // Add new board to history
    setHistory([...history, nextSquares]);

    // Switch player turn
    setXIsNext(!xIsNext);
  }

  /*
    Reset entire game
  */
  function handleReset() {
    // Reset board
    setHistory([Array(9).fill(null)]);

    // Set first player to X
    setXIsNext(true);
  }

  return (
    <div className="game">
      <Board
        xIsNext={xIsNext}
        squares={currentSquares}
        onPlay={handlePlay}
        onReset={handleReset}
      />
    </div>
  );
}
