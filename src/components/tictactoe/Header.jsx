export default function Header({ scores, mode, onModeChange }) {
  return (
    <div style={s.wrapper}>
      <div style={s.top}>
        <div style={s.brand}>
          <span style={s.logo}>✕ ○</span>
          <div>
            <h1 style={s.title}>Tic-Tac-Toe</h1>
            <p style={s.sub}>First to three in a row wins</p>
          </div>
        </div>

        {/* Mode Toggle */}
        <div style={s.modeToggle}>
          <button
            onClick={() => onModeChange("pvp")}
            style={{ ...s.modeBtn, ...(mode === "pvp" ? s.modeBtnActive : {}) }}
          >
            👥 2 Players
          </button>
          <button
            onClick={() => onModeChange("ai")}
            style={{ ...s.modeBtn, ...(mode === "ai" ? s.modeBtnActive : {}) }}
          >
            🤖 vs AI
          </button>
        </div>
      </div>

      {/* Scoreboard */}
      <div style={s.scores}>
        <div style={s.scoreCard}>
          <span style={{ ...s.symbol, color: "#f472b6" }}>✕</span>
          <span style={s.playerName}>{mode === "ai" ? "You" : "Player X"}</span>
          <span style={s.scoreNum}>{scores.X}</span>
        </div>
        <div style={s.scoreCard}>
          <span style={{ ...s.symbol, color: "#94a3b8" }}>—</span>
          <span style={s.playerName}>Draws</span>
          <span style={s.scoreNum}>{scores.D}</span>
        </div>
        <div style={s.scoreCard}>
          <span style={{ ...s.symbol, color: "#818cf8" }}>○</span>
          <span style={s.playerName}>{mode === "ai" ? "AI" : "Player O"}</span>
          <span style={s.scoreNum}>{scores.O}</span>
        </div>
      </div>
    </div>
  );
}

const s = {
  wrapper: { paddingBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.06)" },
  top: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 },
  brand: { display: "flex", alignItems: "center", gap: 12 },
  logo: { fontSize: 22, fontWeight: 900, letterSpacing: "-2px", background: "linear-gradient(135deg, #f472b6, #818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  title: { fontSize: 20, fontWeight: 800, color: "#fff", margin: 0, letterSpacing: "-0.5px", fontFamily: "'DM Sans', sans-serif" },
  sub: { fontSize: 11, color: "#6b7280", margin: 0, letterSpacing: "1px", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif" },
  modeToggle: { display: "flex", gap: 6, background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: 4, border: "1px solid rgba(255,255,255,0.06)" },
  modeBtn: { background: "transparent", border: "none", color: "#6b7280", fontSize: 13, fontWeight: 600, padding: "8px 16px", borderRadius: 7, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s" },
  modeBtnActive: { background: "rgba(129,140,248,0.2)", color: "#c7d2fe", border: "1px solid rgba(129,140,248,0.3)" },
  scores: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 },
  scoreCard: { textAlign: "center", padding: "14px 8px", background: "rgba(255,255,255,0.03)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: 4 },
  symbol: { fontSize: 20, fontWeight: 900, lineHeight: 1 },
  playerName: { fontSize: 11, color: "#6b7280", letterSpacing: "1px", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif" },
  scoreNum: { fontSize: 28, fontWeight: 800, color: "#fff", fontFamily: "'DM Sans', sans-serif", lineHeight: 1 },
};
