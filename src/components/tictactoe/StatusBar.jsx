export default function StatusBar({ status, currentPlayer, winner, isDraw, mode, onRestart }) {
  const isX = currentPlayer === "X";

  let message = "";
  let color = "#9ca3af";
  let icon = "";

  if (winner) {
    const isAIWin = mode === "ai" && winner === "O";
    const isPlayerWin = mode === "ai" && winner === "X";
    icon = winner === "X" ? "✕" : "○";
    color = winner === "X" ? "#f472b6" : "#818cf8";
    message = isAIWin ? "AI wins this round!" : isPlayerWin ? "You win! 🎉" : `Player ${winner} wins!`;
  } else if (isDraw) {
    icon = "🤝";
    color = "#94a3b8";
    message = "It's a draw!";
  } else {
    icon = isX ? "✕" : "○";
    color = isX ? "#f472b6" : "#818cf8";
    const turnLabel = mode === "ai" && !isX ? "AI's turn" : mode === "ai" && isX ? "Your turn" : `Player ${currentPlayer}'s turn`;
    message = turnLabel;
  }

  return (
    <div style={s.wrapper}>
      <div style={{ ...s.pill, borderColor: color + "44", background: color + "11" }}>
        <span style={{ ...s.icon, color }}>{icon}</span>
        <span style={{ ...s.msg, color: winner || isDraw ? color : "#e5e7eb" }}>{message}</span>
      </div>
      {(winner || isDraw) && (
        <button
          onClick={onRestart}
          style={s.restartBtn}
          onMouseEnter={e => Object.assign(e.currentTarget.style, { background: "rgba(129,140,248,0.25)", color: "#c7d2fe" })}
          onMouseLeave={e => Object.assign(e.currentTarget.style, { background: "rgba(129,140,248,0.1)", color: "#818cf8" })}
        >
          Play Again →
        </button>
      )}
    </div>
  );
}

const s = {
  wrapper: {
    display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "4px 0 8px",
  },
  pill: {
    display: "flex", alignItems: "center", gap: 8,
    padding: "10px 24px", borderRadius: 100,
    border: "1px solid", transition: "all 0.3s ease",
  },
  icon: { fontSize: 18, fontWeight: 900, lineHeight: 1 },
  msg: { fontSize: 15, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.2px" },
  restartBtn: {
    background: "rgba(129,140,248,0.1)", color: "#818cf8",
    border: "1px solid rgba(129,140,248,0.25)", borderRadius: 8,
    padding: "10px 24px", fontSize: 14, fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
    transition: "all 0.2s ease",
  },
};
