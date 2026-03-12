import { useState } from "react";

export default function QuizTab({ principle: p }) {
  const [revealed, setRevealed] = useState({});

  // toggle a card open or closed
  const toggle = (i) => {
    setRevealed(prev => ({ ...prev, [i]: !prev[i] }));
  };

  // count how many are currently revealed
  const totalQuestions = p.exam.length;
  const revealedCount = Object.values(revealed).filter(Boolean).length;
  const allRevealed = revealedCount === totalQuestions;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

      {/* score bar at the top */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "4px"
      }}>
        <div style={{ fontSize: "10px", color: "#444", letterSpacing: "3px" }}>
          CLICK A CARD TO REVEAL THE ANSWER
        </div>
        <div style={{
          fontSize: "12px",
          color: allRevealed ? p.color : "#555",
          fontWeight: "bold",
          letterSpacing: "1px",
          transition: "color 0.3s"
        }}>
          {revealedCount}/{totalQuestions} revealed
        </div>
      </div>

      {/* question cards */}
      {p.exam.map((qa, i) => (
        <div
          key={i}
          onClick={() => toggle(i)}
          style={{
            border: `1px solid ${revealed[i] ? p.color + "60" : "#2a2a3e"}`,
            borderRadius: "6px",
            overflow: "hidden",
            cursor: "pointer",
            transition: "all 0.3s",
            boxShadow: revealed[i] ? `0 0 16px ${p.color}18` : "none"
          }}
        >
          <div style={{
            padding: "16px 20px",
            background: "#0d0d18",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px"
          }}>
            <div style={{
              fontSize: "14px",
              color: "#ccc",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}>
              <span style={{
                color: p.color,
                fontSize: "10px",
                background: `${p.color}18`,
                padding: "2px 8px",
                borderRadius: "2px",
                flexShrink: 0
              }}>
                Q{i + 1}
              </span>
              {qa.q}
            </div>
            <span style={{ color: "#444", fontSize: "14px", flexShrink: 0 }}>
              {revealed[i] ? "▲" : "▼"}
            </span>
          </div>

          {revealed[i] && (
            <div style={{
              padding: "14px 20px",
              background: `${p.color}0d`,
              borderTop: `1px solid ${p.color}30`,
              fontSize: "14px",
              color: p.color,
              lineHeight: "1.6",
              display: "flex",
              gap: "8px"
            }}>
              <span>✓</span>
              <span>{qa.a}</span>
            </div>
          )}
        </div>
      ))}

      {/* result message — only shows when all revealed */}
      {allRevealed && (
        <div style={{
          marginTop: "8px",
          padding: "16px 20px",
          border: `1px solid ${p.color}40`,
          borderRadius: "6px",
          background: `${p.color}0d`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <span style={{ fontSize: "14px", color: p.color }}>
            🎯 You revealed all {totalQuestions} answers!
          </span>
          {/* reset button */}
          <button
            onClick={(e) => {
              e.stopPropagation(); // don't trigger card toggle
              setRevealed({});
            }}
            style={{
              padding: "6px 14px",
              background: "transparent",
              border: `1px solid ${p.color}`,
              color: p.color,
              borderRadius: "4px",
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: "11px",
              letterSpacing: "1px"
            }}
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
}