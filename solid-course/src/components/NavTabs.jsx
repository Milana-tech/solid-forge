export default function NavTabs({ principles, active, onSelect, learned }) {
  return (
    <div style={{
      display: "flex",
      background: "#0d0d18",
      borderBottom: "1px solid #1e1e30",
      overflowX: "auto"
    }}>
      {principles.map((pr, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          style={{
            padding: "13px 18px",
            border: "none",
            borderBottom: active === i ? `3px solid ${pr.color}` : "3px solid transparent",
            background: active === i ? `${pr.color}12` : "transparent",
            color: active === i ? pr.color : "#444",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: "12px",
            fontWeight: "bold",
            letterSpacing: "1px",
            whiteSpace: "nowrap",
            transition: "all 0.2s"
          }}
        >
          {pr.letter} — {pr.name.split(" ")[0]}
          {/* show checkmark if learned */}
          {learned.includes(i) && (
            <span style={{
              marginLeft: "6px",
              fontSize: "10px",
              color: pr.color
            }}>✓</span>
          )}
        </button>
      ))}
    </div>
  );
}