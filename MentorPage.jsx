import { useState } from "react";
import { Card, Btn, Input, Select, Badge, Fade, SectionHead, Pill } from "../components/UI";
import api from "../utils/api";

export default function IdeasPage() {
  const [form, setForm] = useState({ interest: "food", skills: "", budget: "low", location: "" });
  const [ideas, setIdeas] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    setLoading(true); setError(""); setIdeas(null);
    try {
      const data = await api.post("ideas/generate", form);
      setIdeas(data.ideas);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const diffColor = { Easy: "#4ade80", Medium: "#facc15", Hard: "#f87171" };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "90px 24px 60px" }}>
      <Fade>
        <SectionHead title="💡 AI Idea Generator" sub="Tell us about yourself — we'll suggest the right micro-business." />
        <Card>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 20 }}>
            <Select label="Your Interest" value={form.interest} onChange={e => setForm({ ...form, interest: e.target.value })}>
              <option value="food">🥘 Food & Cooking</option>
              <option value="craft">🎨 Crafts & Art</option>
              <option value="beauty">💄 Beauty & Skincare</option>
              <option value="tailoring">🧵 Tailoring & Fashion</option>
            </Select>
            <Input label="Your Skills" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })} placeholder="e.g. baking, embroidery…" />
            <Select label="Starting Budget" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}>
              <option value="low">Under ₹5,000</option>
              <option value="mid">₹5,000 – ₹15,000</option>
              <option value="high">₹15,000+</option>
            </Select>
            <Input label="Your City" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="e.g. Jaipur" />
          </div>
          {error && <Pill type="error" style={{ marginBottom: 14 }}>{error}</Pill>}
          <Btn onClick={generate} disabled={loading}>{loading ? "⏳ Generating…" : "✨ Generate Ideas"}</Btn>
        </Card>
      </Fade>

      {ideas && (
        <div style={{ marginTop: 36, display: "grid", gap: 18 }}>
          {ideas.map((idea, i) => (
            <Fade key={i} delay={i * 0.08}>
              <Card>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 20, color: "#e8e0f0", marginBottom: 10 }}>{idea.name}</h3>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <Badge color="#8B7CF6">Startup: {idea.startupCost}</Badge>
                      <Badge color="#4ade80">Revenue: {idea.potentialRevenue}</Badge>
                      <Badge color={diffColor[idea.difficulty] || "#facc15"}>{idea.difficulty}</Badge>
                    </div>
                  </div>
                  <div style={{ background: "rgba(139,124,246,0.1)", border: "1px solid rgba(139,124,246,0.2)", borderRadius: 14, padding: "14px 20px", textAlign: "right", minWidth: 160 }}>
                    <div style={{ fontSize: 11, color: "#7060a0", fontWeight: 600, marginBottom: 2, textTransform: "uppercase", letterSpacing: 0.5 }}>Suggested Brand</div>
                    <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 900, fontSize: 20, color: "#c084fc" }}>{idea.brandName}</div>
                    <div style={{ fontSize: 12, color: "#f472b6", fontStyle: "italic", marginTop: 2 }}>"{idea.tagline}"</div>
                  </div>
                </div>
              </Card>
            </Fade>
          ))}
        </div>
      )}
    </div>
  );
}
