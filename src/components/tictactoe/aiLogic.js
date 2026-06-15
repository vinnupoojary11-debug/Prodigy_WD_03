export const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], 
  [0, 3, 6], [1, 4, 7], [2, 5, 8], 
  [0, 4, 8], [2, 4, 6],             
];

export function checkWinner(squares) {
  for (const [a, b, c] of WIN_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

export function isDraw(squares) {
  return squares.every(Boolean) && !checkWinner(squares);
}

// Minimax with alpha-beta pruning
function minimax(squares, isMaximising, alpha, beta, depth) {
  const result = checkWinner(squares);
  if (result) return result.winner === "O" ? 10 - depth : depth - 10;
  if (squares.every(Boolean)) return 0;

  const moves = squares.map((v, i) => v ? null : i).filter(i => i !== null);

  if (isMaximising) {
    let best = -Infinity;
    for (const move of moves) {
      const next = [...squares];
      next[move] = "O";
      const score = minimax(next, false, alpha, beta, depth + 1);
      best = Math.max(best, score);
      alpha = Math.max(alpha, score);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const move of moves) {
      const next = [...squares];
      next[move] = "X";
      const score = minimax(next, true, alpha, beta, depth + 1);
      best = Math.min(best, score);
      beta = Math.min(beta, score);
      if (beta <= alpha) break;
    }
    return best;
  }
}

export function getBestMove(squares) {
  const moves = squares.map((v, i) => v ? null : i).filter(i => i !== null);
  let bestScore = -Infinity;
  let bestMove = moves[0];

  for (const move of moves) {
    const next = [...squares];
    next[move] = "O";
    const score = minimax(next, false, -Infinity, Infinity, 0);
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }
  return bestMove;
}
