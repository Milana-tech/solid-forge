import useWindowSize from "./hooks/useWindowSize";
import { useState, useEffect } from "react";
import principles from "./data/principles";
import Header from "./components/Header";
import NavTabs from "./components/NavTabs";
import PrincipleCard from "./components/PrincipleCard";
import LearnTab from "./components/LearnTab";
import QuizTab from "./components/QuizTab";

export default function App() {
  const width = useWindowSize();

  const [active, setActive] = useState(() => {
    const saved = localStorage.getItem("lastPrinciple");
    return saved !== null ? Number(saved) : 0;
  });

  const [learned, setLearned] = useState(() => {
    const saved = localStorage.getItem("learnedPrinciples");
    return saved !== null ? JSON.parse(saved) : [];
  });

  const [tab, setTab] = useState("learn");

  useEffect(() => {
    localStorage.setItem("lastPrinciple", active);
  }, [active]);

  useEffect(() => {
    localStorage.setItem("learnedPrinciples", JSON.stringify(learned));
  }, [learned]);

  const p = principles[active];
  const go = (i) => { setActive(i); setTab("learn"); };

  const toggleLearned = () => {
    setLearned(prev =>
      prev.includes(active)
        ? prev.filter(i => i !== active)  // remove if already learned
        : [...prev, active]               // add if not learned
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#e8e8f0", fontFamily: "'Courier New', monospace", display: "flex", flexDirection: "column" }}>
      <Header principles={principles} active={active} />
      <NavTabs
        principles={principles}
        active={active}
        onSelect={go}
        learned={learned}
      />

      <div style={{ flex: 1, padding: width < 768 ? "16px 12px" : "24px", maxWidth: "960px", width: "100%", margin: "0 auto", boxSizing: "border-box" }}>
        <PrincipleCard
          principle={p}
          isLearned={learned.includes(active)}
          onToggleLearned={toggleLearned}
        />

        <div style={{ display: "flex", gap: "8px", marginBottom: "18px" }}>
          {[["learn", "📖 Learn"], ["quiz", "🧠 Quiz"]].map(([t, label]) => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "8px 20px",
              border: `1px solid ${tab === t ? p.color : "#2a2a3e"}`,
              background: tab === t ? `${p.color}18` : "transparent",
              color: tab === t ? p.color : "#555",
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: "12px",
              letterSpacing: "2px",
              borderRadius: "4px",
              transition: "all 0.2s",
              fontWeight: tab === t ? "bold" : "normal"
            }}>
              {label}
            </button>
          ))}
        </div>

        {tab === "learn" && <LearnTab principle={p} />}
        {tab === "quiz" && <QuizTab principle={p} />}

        <div style={{ marginTop: "28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={() => go((active + 4) % 5)} style={{ padding: "10px 22px", background: "transparent", color: "#555", border: "1px solid #2a2a3e", borderRadius: "4px", cursor: "pointer", fontFamily: "inherit", fontSize: "11px", letterSpacing: "2px" }}>← PREV</button>
          <div style={{ display: "flex", gap: "6px" }}>
            {principles.map((_, i) => (
              <div key={i} onClick={() => go(i)} style={{ width: i === active ? "24px" : "6px", height: "6px", borderRadius: "3px", background: i === active ? p.color : "#2a2a3e", transition: "all 0.3s", cursor: "pointer" }} />
            ))}
          </div>
          <button onClick={() => go((active + 1) % 5)} style={{ padding: "10px 22px", background: p.color, color: "#000", border: "none", borderRadius: "4px", cursor: "pointer", fontFamily: "inherit", fontWeight: "bold", fontSize: "11px", letterSpacing: "2px" }}>NEXT →</button>
        </div>
      </div>

      <div style={{ height: "3px", background: "#1a1a2e" }}>
        <div style={{ height: "100%", width: `${((active + 1) / 5) * 100}%`, background: p.color, transition: "all 0.4s ease" }} />
      </div>
    </div>
  );
}