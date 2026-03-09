import { Card, Fade, SectionHead } from "../components/UI";

const CARDS = [
  { icon: "💬", title: "WhatsApp Selling", color: "#25D366", tips: ["Set up a WhatsApp Business catalog with photos and prices", "Use broadcast lists to send weekly offers (max 256 contacts)", "Share short video clips of your product being made", "Add a payment UPI link to every product message"] },
  { icon: "📸", title: "Instagram Marketing", color: "#E1306C", tips: ["Post 3x per week: product, behind-scenes, customer review", "Use 8–12 niche hashtags (e.g. #homemadepickles #jaipur)", "Reels of your process get 3–5x more reach than photos", "Reply to every comment within 2 hours for better algorithm reach"] },
  { icon: "📷", title: "Product Photography", color: "#FDBA74", tips: ["Shoot in indirect window light — no direct sunlight or flash", "Use a plain white or wooden board as background", "Show scale: place your product next to a common object", "Edit free with Snapseed: raise Highlights, lower Shadows"] },
  { icon: "🎁", title: "Packaging Ideas", color: "#8B7CF6", tips: ["A handwritten thank-you note costs ₹2 and builds loyalty", "Kraft paper or jute bags look premium and eco-friendly", "One branded sticker on every package is enough", "Add a QR code that links to your WhatsApp for reorders"] },
];

export default function LearnPage() {
  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "90px 24px 60px" }}>
      <Fade>
        <SectionHead title="📚 Marketing Hub" sub="Practical guides to grow your business online and offline" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: 20 }}>
          {CARDS.map((c, i) => (
            <Fade key={c.title} delay={i * 0.08}>
              <Card>
                <div style={{ fontSize: 40, textAlign: "center", background: c.color + "18", borderRadius: 14, padding: "14px 0", marginBottom: 14 }}>{c.icon}</div>
                <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 16, color: "#e8e0f0", marginBottom: 14, textAlign: "center" }}>{c.title}</h3>
                <ul style={{ paddingLeft: 18, margin: 0 }}>
                  {c.tips.map((t, j) => <li key={j} style={{ color: "#8070a8", fontSize: 13, lineHeight: 1.9, marginBottom: 2 }}>{t}</li>)}
                </ul>
              </Card>
            </Fade>
          ))}
        </div>
      </Fade>
    </div>
  );
}
