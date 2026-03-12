export default function Header({ principles, active }) {
  return (
    <div style={{
      background: "#0f0f1a",
      borderBottom: "1px solid #2a2a3e",
      padding: "14px 24px",
      display: "flex",
      alignItems: "center",
      gap: "12px"
    }}>
      <div style={{ fontSize: "20px", fontWeight: "bold", letterSpacing: "5px" }}>
        {principles.map((pr, i) => (
          <span key={i} style={{ color: i === active ? pr.color : "#333", transition: "color 0.3s" }}>
            {pr.letter}
          </span>
        ))}
        <span style={{ color: "#333", fontSize: "13px", letterSpacing: "3px" }}> PRINCIPLES</span>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ fontSize: "10px", color: "#444", letterSpacing: "3px" }}>EXAM PREP</div>
    </div>
  );
}