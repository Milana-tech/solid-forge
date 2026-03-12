export default function PrincipleCard({ principle: p, isLearned, onToggleLearned }) {
  return (
    <div style={{
      marginBottom: "24px",
      padding: "22px",
      border: `1px solid ${p.color}40`,
      borderLeft: `4px solid ${p.color}`,
      background: `${p.color}08`,
      borderRadius: "6px"
    }}>
      <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
        <div style={{ fontSize: "36px", color: p.color, opacity: 0.7, lineHeight: 1, flexShrink: 0 }}>◈</div>
        <div style={{ flex: 1 }}>

          {/* title row with mark as learned button */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px", flexWrap: "wrap", gap: "10px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "10px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "26px", fontWeight: "bold", color: p.color }}>{p.letter}</span>
              <span style={{ fontSize: "15px", fontWeight: "bold", color: "#e8e8f0" }}>{p.name} Principle</span>
              <span style={{ fontSize: "10px", color: p.color, letterSpacing: "2px", textTransform: "uppercase" }}>— {p.subtitle}</span>
            </div>

            {/* mark as learned button */}
            <button
              onClick={onToggleLearned}
              style={{
                padding: "6px 14px",
                border: `1px solid ${isLearned ? p.color : "#2a2a3e"}`,
                background: isLearned ? `${p.color}20` : "transparent",
                color: isLearned ? p.color : "#555",
                borderRadius: "4px",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "11px",
                letterSpacing: "1px",
                transition: "all 0.3s",
                whiteSpace: "nowrap"
              }}
            >
              {isLearned ? "✓ Learned" : "Mark as learned"}
            </button>
          </div>

          <p style={{ color: "#999", fontSize: "13px", lineHeight: "1.8", margin: "0 0 12px" }}>{p.definition}</p>
          <div style={{
            padding: "10px 14px",
            background: "#080810",
            border: "1px solid #2a2a3e",
            borderRadius: "4px",
            fontSize: "12px",
            color: "#777",
            lineHeight: "1.6"
          }}>
            💡 {p.keyIdea}
          </div>
        </div>
      </div>
    </div>
  );
}