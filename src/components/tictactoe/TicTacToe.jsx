import { useState, useEffect, useCallback } from "react";
import Header from "./Header";
import Board from "./Board";
import StatusBar from "./StatusBar";
import { checkWinner, isDraw, getBestMove } from "./aiLogic";

const EMPTY_BOARD = Array(9).fill(null);

export default function TicTacToe() {
  const [squares, setSquares] = useState([...EMPTY_BOARD]);
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [mode, setMode] = useState("ai"); // "ai" | "pvp"
  const [scores, setScores] = useState({ X: 0, O: 0, D: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [winResult, setWinResult] = useState(null); // { winner, line }
  const [drawResult, setDrawResult] = useState(false);
  const [isThinking, setIsThinking] = useState(false);

  // Check game state after every move
  const checkGameState = useCallback((board) => {
    const result = checkWinner(board);
    if (result) {
      setWinResult(result);
      setGameOver(true);
      setScores(prev => ({ ...prev, [result.winner]: prev[result.winner] + 1 }));
      return true;
    }
    if (isDraw(board)) {
      setDrawResult(true);
      setGameOver(true);
      setScores(prev => ({ ...prev, D: prev.D + 1 }));
      return true;
    }
    return false;
  }, []);

  // AI move
  useEffect(() => {
    if (mode !== "ai" || currentPlayer !== "O" || gameOver) return;

    setIsThinking(true);
    const timer = setTimeout(() => {
      const move = getBestMove(squares);
      if (move === undefined || move === null) return;

      const next = [...squares];
      next[move] = "O";
      setSquares(next);

      const ended = checkGameState(next);
      if (!ended) setCurrentPlayer("X");
      setIsThinking(false);
    }, 500); // slight delay so it feels natural

    return () => clearTimeout(timer);
  }, [currentPlayer, mode, squares, gameOver, checkGameState]);

  const handleCellClick = (index) => {
    if (squares[index] || gameOver || isThinking) return;
    if (mode === "ai" && currentPlayer === "O") return;

    const next = [...squares];
    next[index] = currentPlayer;
    setSquares(next);

    const ended = checkGameState(next);
    if (!ended) setCurrentPlayer(prev => prev === "X" ? "O" : "X");
  };

  const handleRestart = () => {
    setSquares([...EMPTY_BOARD]);
    setCurrentPlayer("X");
    setGameOver(false);
    setWinResult(null);
    setDrawResult(false);
    setIsThinking(false);
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    handleRestart();
    setScores({ X: 0, O: 0, D: 0 });
  };

  return (
    <div style={page.bg}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes popIn {
          0% { transform: scale(0) rotate(-10deg); opacity: 0; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Ambient orbs */}
      <div style={{ ...page.orb, top: "5%", left: "5%", background: "radial-gradient(circle, rgba(244,114,182,0.12) 0%, transparent 70%)" }} />
      <div style={{ ...page.orb, bottom: "10%", right: "5%", background: "radial-gradient(circle, rgba(129,140,248,0.12) 0%, transparent 70%)" }} />

      <div style={page.card}>
        <Header scores={scores} mode={mode} onModeChange={handleModeChange} />

        <StatusBar
          currentPlayer={currentPlayer}
          winner={winResult?.winner}
          isDraw={drawResult}
          mode={mode}
          onRestart={handleRestart}
        />

        <Board
          squares={squares}
          onCellClick={handleCellClick}
          winLine={winResult?.line}
          isThinking={isThinking}
        />

        {/* Reset scores */}
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <button
            onClick={() => { handleRestart(); setScores({ X: 0, O: 0, D: 0 }); }}
            style={page.resetBtn}
            onMouseEnter={e => (e.currentTarget.style.color = "#f87171")}
            onMouseLeave={e => (e.currentTarget.style.color = "#4b5563")}
          >
            Reset All Scores
          </button>
        </div>
      </div>
    </div>
  );
}

const page = {
  bg: {
    minHeight: "100vh",
    background: "#06040f",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px 16px",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'DM Sans', sans-serif",
  },
  orb: {
    position: "absolute",
    width: 450,
    height: 450,
    borderRadius: "50%",
    filter: "blur(70px)",
    pointerEvents: "none",
  },
  card: {
    width: "100%",
    maxWidth: 440,
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 24,
    padding: "24px 28px 28px",
    backdropFilter: "blur(20px)",
    position: "relative",
    zIndex: 1,
    boxShadow: "0 25px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  resetBtn: {
    background: "transparent",
    border: "none",
    color: "#4b5563",
    fontSize: 12,
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    padding: "4px 8px",
    transition: "color 0.2s",
    letterSpacing: "0.5px",
  },
};
