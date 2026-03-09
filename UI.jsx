import { useState, useRef, useEffect } from "react";
import { Card, Btn, Input, Fade, SectionHead } from "../components/UI";
import api from "../utils/api";

const SUGGESTIONS = [
  "How do I price my pickles?",
  "Best way to sell on Instagram?",
  "How to register my home business?",
  "I need brand name ideas for my bakery",
];

export default function MentorPage() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! 👋 I'm your ShineBiz AI Mentor. Ask me anything about pricing, marketing, or growing your home business." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg) return;
    setInput("");
    const history = messages.filter(m => m.role !== "assistant" || messages.indexOf(m) > 0);
    setMessages(m => [...m, { role: "user", content: msg }]);
    setTyping(true);

    try {
      const data = await api.post("mentor/chat", { message: msg, history });
      setMessages(m => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", content: "I'm having trouble connecting right now. Please try again shortly." }]);
    }
    setTyping(false);
  };

  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "90px 24px 60px" }}>
      <Fade>
        <SectionHead title="🤖 AI Business Mentor" sub="Powered by Claude — ask anything about your business" />
        <Card style={{ padding: 0, overflow: "hidden" }}>
          {/* Messages */}
          <div style={{ height: 440, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                <div style={{
                  maxWidth: "80%", padding: "11px 17px", fontSize: 14, lineHeight: 1.75, borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background: m.role === "user" ? "linear-gradient(135deg,#8B7CF6,#c084fc)" : "rgba(255,255,255,0.05)",
                  border: m.role === "assistant" ? "1px solid rgba(139,124,246,0.2)" : "none",
                  color: m.role === "user" ? "#fff" : "#d0c8e0",
                }}>
                  {m.role === "assistant" && <div style={{ fontSize: 11, color: "#8B7CF6", fontWeight: 700, marginBottom: 4, letterSpacing: 0.5 }}>✦ MENTOR</div>}
                  {m.content}
                </div>
              </div>
            ))}
            {typing && (
              <div style={{ display: "flex" }}>
                <div style={{ padding: "12px 18px", borderRadius: "18px 18px 18px 4px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,124,246,0.2)" }}>
                  <style>{`@keyframes blink{0%,80%,100%{opacity:0.3}40%{opacity:1}}`}</style>
                  <div style={{ display: "flex", gap: 5 }}>
                    {[0, 1, 2].map(d => <span key={d} style={{ width: 7, height: 7, borderRadius: "50%", background: "#8B7CF6", display: "inline-block", animation: `blink 1.2s ${d * 0.2}s infinite` }} />)}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          <div style={{ borderTop: "1px solid rgba(139,124,246,0.12)", padding: "12px 20px 0" }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => send(s)} style={{
                  padding: "5px 12px", borderRadius: 50, background: "rgba(139,124,246,0.1)",
                  border: "1px solid rgba(139,124,246,0.25)", color: "#9080c0", fontSize: 11, fontWeight: 500, cursor: "pointer",
                }}>{s}</button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div style={{ padding: "10px 20px 20px", display: "flex", gap: 10 }}>
            <input
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Ask about pricing, marketing, business strategy…"
              style={{
                flex: 1, padding: "11px 16px", borderRadius: 12, fontSize: 14,
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(139,124,246,0.25)",
                color: "#e8e0f0", outline: "none", fontFamily: "inherit",
              }}
              onFocus={e => { e.target.style.borderColor = "#8B7CF6"; }}
              onBlur={e => { e.target.style.borderColor = "rgba(139,124,246,0.25)"; }}
            />
            <Btn sm onClick={() => send()}>Send ➤</Btn>
          </div>
        </Card>
      </Fade>
    </div>
  );
}
