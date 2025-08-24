// CRIO_SOLUTION_START_MODULE_ONE
import { useMemo, useState } from "react";
import "./App.css";

const LINES = [
  [0,1,2],[3,4,5],[6,7,8],        // rows
  [0,3,6],[1,4,7],[2,5,8],        // cols
  [0,4,8],[2,4,6],                // diagonals
];

function calcWinner(sq) {
  for (const [a,b,c] of LINES) {
    if (sq[a] && sq[a] === sq[b] && sq[a] === sq[c]) {
      return { player: sq[a], line: [a,b,c] };
    }
  }
  return null;
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [score, setScore] = useState({ X: 0, O: 0, D: 0 });

  const winner = useMemo(() => calcWinner(squares), [squares]);
  const filled = useMemo(() => squares.every(Boolean), [squares]);
  const isDraw = !winner && filled;

  const status = winner
    ? `Winner: ${winner.player}`
    : isDraw
      ? "It's a draw!"
      : `Turn: ${xIsNext ? "X" : "O"}`;

  function handleClick(i) {
    if (squares[i] || winner) return;
    const next = squares.slice();
    next[i] = xIsNext ? "X" : "O";
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  // Start a fresh round, update scoreboard if the round just ended
  function playAgain() {
    // Tally result (only once per finished round)
    if (winner) setScore(s => ({ ...s, [winner.player]: s[winner.player] + 1 }));
    else if (isDraw) setScore(s => ({ ...s, D: s.D + 1 }));

    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  // Reset everything, including scoreboard
  function resetAll() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setScore({ X: 0, O: 0, D: 0 });
  }

  const isWinning = (idx) => winner?.line.includes(idx);

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Tic-Tac-Toe</h1>

        <div className="score">
          <div className="chip x">X: {score.X}</div>
          <div className="chip d">Draws: {score.D}</div>
          <div className="chip o">O: {score.O}</div>
        </div>

        <div className="status" data-finished={!!winner || isDraw}>
          {status}
        </div>

        <div className="board" role="grid" aria-label="Tic Tac Toe Board">
          {squares.map((val, i) => (
            <button
              key={i}
              className={`cell ${isWinning(i) ? "win" : ""}`}
              onClick={() => handleClick(i)}
              disabled={!!winner || !!val}
              role="gridcell"
              aria-label={`cell ${i + 1}`}
            >
              {val}
            </button>
          ))}
        </div>

        <div className="actions">
          <button className="btn primary" onClick={playAgain}>
            {winner || isDraw ? "Play Again" : "Restart Round"}
          </button>
          <button className="btn ghost" onClick={resetAll}>Reset All</button>
        </div>
      </div>
    </div>
  );
}
// CRIO_SOLUTION_END_MODULE_ONE