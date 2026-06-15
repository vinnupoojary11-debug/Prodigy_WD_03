export default function Board({ squares, onCellClick, winLine, isThinking }) {
  return (
    <div style={s.wrapper}>
      {isThinking && (
        <div style={s.thinkingBanner}>🤖 AI is thinking...</div>
      )}
      <div style={s.grid}>
        {squares.map((val, i) => {
          const isWinCell = winLine?.includes(i);
          const isEmpty = !val;
          return (
            <button
              key={i}
              onClick={() => onCellClick(i)}
              disabled={!!val || isThinking}
              style={{
                ...s.cell,
                ...(isWinCell ? s.cellWin : {}),
                ...(isEmpty && !isThinking ? s.cellHover : {}),
                cursor: val || isThinking ? "not-allowed" : "pointer",
              }}
              onMouseEnter={e => {
                if (!val && !isThinking) e.currentTarget.style.background = "rgba(129,140,248,0.1)";
              }}
              onMouseLeave={e => {
                if (!val && !isThinking) e.currentTarget.style.background = isWinCell
                  ? "rgba(129,140,248,0.15)" : "rgba(255,255,255,0.02)";
              }}
            >
              {val && (
                <span style={{
                  ...s.mark,
                  ...(val === "X" ? s.markX : s.markO),
                  ...(isWinCell ? s.markWin : {}),
                }}>
                  {val}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const s = {
  wrapper: { position: "relative", padding: "16px 0" },
  thinkingBanner: {
    textAlign: "center", fontSize: 13, color: "#818cf8",
    fontFamily: "'DM Sans', sans-serif", marginBottom: 12,
    letterSpacing: "0.5px", animation: "pulse 1.2s ease-in-out infinite",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 10,
    maxWidth: 340,
    margin: "0 auto",
  },
  cell: {
    aspectRatio: "1",
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 48,
    fontWeight: 900,
    transition: "all 0.18s ease",
    outline: "none",
    padding: 0,
  },
  cellWin: {
    background: "rgba(129,140,248,0.15)",
    border: "1px solid rgba(129,140,248,0.4)",
    boxShadow: "0 0 20px rgba(129,140,248,0.2)",
  },
  cellHover: {
    background: "rgba(255,255,255,0.02)",
  },
  mark: {
    display: "block",
    lineHeight: 1,
    fontFamily: "'DM Sans', sans-serif",
    animation: "popIn 0.2s cubic-bezier(0.34,1.56,0.64,1) forwards",
  },
  markX: { color: "#f472b6", textShadow: "0 0 20px rgba(244,114,182,0.5)" },
  markO: { color: "#818cf8", textShadow: "0 0 20px rgba(129,140,248,0.5)" },
  markWin: { transform: "scale(1.1)", filter: "brightness(1.3)" },
};
