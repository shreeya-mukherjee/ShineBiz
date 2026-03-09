import { useState, useEffect } from "react";
import { Btn } from "./UI";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "ideas", label: "Ideas" },
  { id: "finance", label: "Finance" },
  { id: "marketplace", label: "Market" },
  { id: "mentor", label: "AI Mentor" },
  { id: "branding", label: "Branding" },
  { id: "learn", label: "Learn" },
  { id: "schemes", label: "Schemes" },
  { id: "dashboard", label: "Dashboard" },
];

export default function Nav({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
      background: scrolled ? "rgba(13,10,26,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(139,124,246,0.12)" : "none",
      transition: "all 0.4s", padding: "0 20px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", height: 60, gap: 4, justifyContent: "space-between" }}>
        {/* Logo */}
        <button onClick={() => setActive("home")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "Syne,sans-serif", fontWeight: 900, fontSize: 20, color: "#fff", letterSpacing: -0.5, flexShrink: 0 }}>
          <span style={{ color: "#8B7CF6" }}>✦</span> ShineBiz
        </button>

        {/* Links */}
        <div style={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {LINKS.map(l => (
            <button key={l.id} onClick={() => setActive(l.id)} style={{
              background: active === l.id ? "rgba(139,124,246,0.18)" : "transparent",
              color: active === l.id ? "#c084fc" : "#9080b0",
              border: "none", borderRadius: 8, padding: "5px 12px",
              fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit",
              transition: "all 0.18s",
            }}
              onMouseEnter={e => { if (active !== l.id) e.currentTarget.style.color = "#e8e0f0"; }}
              onMouseLeave={e => { if (active !== l.id) e.currentTarget.style.color = "#9080b0"; }}
            >{l.label}</button>
          ))}
        </div>
      </div>
    </nav>
  );
}
