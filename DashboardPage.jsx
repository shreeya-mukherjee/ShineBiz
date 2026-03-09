import { useState } from "react";
import { Card, Btn, Input, Fade, SectionHead, Pill } from "../components/UI";
import api from "../utils/api";

export default function BrandingPage() {
  const [idea, setIdea] = useState("");
  const [brand, setBrand] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!idea.trim()) return;
    setLoading(true); setError(""); setBrand(null);
    try {
      const data = await api.post("branding/generate", { idea });
      setBrand(data.brand);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: "90px 24px 60px" }}>
      <Fade>
        <SectionHead title="🎨 Brand Generator" sub="Enter your business idea — get a complete brand identity." />
        <Card>
          <div style={{ display: "flex", gap: 12 }}>
            <input
              value={idea}
              onChange={e => setIdea(e.target.value)}
              onKeyDown={e => e.key === "Enter" && generate()}
              placeholder="e.g. homemade pickles, handmade jewelry, custom cakes…"
              style={{
                flex: 1, padding: "12px 16px", borderRadius: 12, fontSize: 14,
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(139,124,246,0.25)",
                color: "#e8e0f0", outline: "none", fontFamily: "inherit",
              }}
              onFocus={e => e.target.style.borderColor = "#8B7CF6"}
              onBlur={e => e.target.style.borderColor = "rgba(139,124,246,0.25)"}
            />
            <Btn onClick={generate} disabled={loading}>{loading ? "⏳" : "✨ Generate"}</Btn>
          </div>
          {error && <Pill type="error" style={{ marginTop: 12 }}>{error}</Pill>}
        </Card>
      </Fade>

      {brand && (
        <Fade delay={0.1}>
          <Card style={{ marginTop: 28, textAlign: "center" }}>
            <div style={{ fontSize: 72, marginBottom: 8 }}>{brand.emoji}</div>
            <h2 style={{
              fontFamily: "Syne,sans-serif", fontWeight: 900, fontSize: "clamp(2rem,6vw,3rem)",
              background: `linear-gradient(135deg,${brand.colors?.[0] || "#8B7CF6"},${brand.colors?.[1] || "#c084fc"})`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 6,
            }}>{brand.name}</h2>
            <p style={{ fontSize: 17, color: "#8070a8", fontStyle: "italic", marginBottom: 24 }}>"{brand.tagline}"</p>

            {/* Colour swatches */}
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 28 }}>
              {(brand.colors || []).map((c, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 48, height: 48, borderRadius: "50%", background: c, boxShadow: `0 4px 18px ${c}80` }} />
                  <span style={{ fontSize: 10, color: "#6050a0", fontWeight: 600 }}>{c}</span>
                </div>
              ))}
            </div>

            {/* Captions */}
            <div style={{ borderTop: "1px solid rgba(139,124,246,0.12)", paddingTop: 20 }}>
              <p style={{ fontSize: 12, color: "#6050a0", fontWeight: 600, letterSpacing: 0.6, marginBottom: 12, textTransform: "uppercase" }}>📱 Social Media Captions</p>
              {(brand.captions || []).map((c, i) => (
                <div key={i} style={{ background: "rgba(139,124,246,0.07)", border: "1px solid rgba(139,124,246,0.14)", borderRadius: 10, padding: "10px 16px", marginBottom: 8, fontSize: 14, color: "#b0a0d0", textAlign: "left" }}>{c}</div>
              ))}
            </div>
          </Card>
        </Fade>
      )}
    </div>
  );
}
