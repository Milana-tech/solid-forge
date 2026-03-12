import useWindowSize from "../hooks/useWindowSize";

export default function LearnTab({ principle: p }) {
  const width = useWindowSize(); 
  const isMobile = width < 768;  

  return (
    <div style={{
      display: "grid",
      // 1 column on mobile, 2 on desktop
      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
      gap: "16px"
    }}>
      {[p.bad, p.good].map((side, si) => (
        <div key={si} style={{
          background: "#0d0d18",
          border: `1px solid ${si === 0 ? "#ff444428" : p.color + "28"}`,
          borderTop: `3px solid ${si === 0 ? "#ff4444" : p.color}`,
          borderRadius: "6px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }}>
          <div style={{
            padding: "11px 16px",
            borderBottom: "1px solid #1e1e30",
            fontSize: "12px",
            color: si === 0 ? "#ff6666" : p.color,
            fontWeight: "bold"
          }}>
            {side.title}
          </div>
          <pre style={{
            padding: "16px",
            fontSize: "11px",
            lineHeight: "1.8",
            color: si === 0 ? "#cc8888" : "#80c880",
            overflowX: "auto",
            margin: 0,
            background: "#060610",
            flex: 1
          }}>
            {side.code}
          </pre>
          <div style={{
            padding: "12px 16px",
            fontSize: "12px",
            color: "#666",
            lineHeight: "1.6",
            borderTop: "1px solid #1e1e30",
            background: "#09090f"
          }}>
            {side.explanation}
          </div>
        </div>
      ))}
    </div>
  );
}