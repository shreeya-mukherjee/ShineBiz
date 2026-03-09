import { useState, useEffect } from "react";
import { Card, Btn, Fade, SectionHead } from "../components/UI";

const ROTATING_WORDS = ["Pickles", "Jewelry", "Cakes", "Tailoring", "Crafts", "Skincare", "Candles"];

const NAV_CARDS = [
  { icon: "💡", title: "AI Idea Generator", desc: "Get personalised micro-business ideas", page: "ideas" },
  { icon: "📐", title: "Budget Planner", desc: "Calculate costs, profit & break-even", page: "finance" },
  { icon: "🛍", title: "Marketplace", desc: "Browse & list homemade products", page: "marketplace" },
  { icon: "🤖", title: "AI Mentor", desc: "24/7 business coaching chatbot", page: "mentor" },
  { icon: "🎨", title: "Brand Generator", desc: "Name, tagline & color palette", page: "branding" },
  { icon: "📚", title: "Learn to Market", desc: "WhatsApp, Instagram & packaging tips", page: "learn" },
  { icon: "🏛", title: "Govt. Schemes", desc: "Mudra Loan, Stand-Up India & more", page: "schemes" },
  { icon: "🗂", title: "My Dashboard", desc: "Track your sales & products", page: "dashboard" },
];

export default function HomePage({ setPage }) {
  const [wordIdx, setWordIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const cycle = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setWordIdx(i => (i + 1) % ROTATING_WORDS.length); setVisible(true); }, 300);
    }, 2200);
    return () => clearInterval(cycle);
  }, []);

  return (
    <div style={{ paddingTop: 80 }}>
      {/* Hero */}
      <section style={{ minHeight: "92vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "60px 24px" }}>
        <Fade>
          <div style={{ display: "inline-block", background: "rgba(139,124,246,0.12)", border: "1px solid rgba(139,124,246,0.3)", borderRadius: 50, padding: "7px 22px", fontSize: 13, fontWeight: 600, color: "#c084fc", marginBottom: 28, letterSpacing: 0.5 }}>
            ✦ AI-Powered Micro-Business Platform
          </div>
        </Fade>

        <Fade delay={0.1}>
          <h1 style={{ fontFamily: "Syne,sans-serif", fontWeight: 900, fontSize: "clamp(2.6rem,6vw,4.8rem)", lineHeight: 1.1, maxWidth: 820, marginBottom: 14, color: "#fff" }}>
            Turn Your Skills Into a<br />
            <span style={{ background: "linear-gradient(120deg,#8B7CF6,#c084fc,#f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Successful Business
            </span>
          </h1>
        </Fade>

        <Fade delay={0.2}>
          <div style={{ fontSize: 20, color: "#9080b0", marginBottom: 6 }}>Start selling your</div>
          <div style={{
            fontSize: "clamp(2rem,4vw,3rem)", fontFamily: "Syne,sans-serif", fontWeight: 800,
            color: "#c084fc", minHeight: 56,
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.3s, transform 0.3s",
          }}>{ROTATING_WORDS[wordIdx]}</div>
        </Fade>

        <Fade delay={0.3}>
          <p style={{ fontSize: 16, color: "#7060a0", maxWidth: 520, margin: "20px auto 36px", lineHeight: 1.8 }}>
            Business idea generation, financial planning, marketplace listings, and AI mentorship — all in one place.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn onClick={() => setPage("ideas")}>💡 Generate My Business Idea</Btn>
            <Btn ghost onClick={() => setPage("marketplace")}>🛍 Browse Marketplace</Btn>
          </div>
        </Fade>
      </section>

      {/* Feature grid */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px 100px" }}>
        <SectionHead title="Everything You Need" sub="Tools designed for home-based entrepreneurs" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>
          {NAV_CARDS.map((c, i) => (
            <Fade key={c.page} delay={i * 0.06}>
              <Card onClick={() => setPage(c.page)} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>{c.icon}</div>
                <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 15, color: "#e8e0f0", marginBottom: 6 }}>{c.title}</div>
                <div style={{ fontSize: 13, color: "#7060a0", lineHeight: 1.5 }}>{c.desc}</div>
              </Card>
            </Fade>
          ))}
        </div>
      </section>
    </div>
  );
}
