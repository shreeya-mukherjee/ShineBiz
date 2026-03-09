import { Card, Fade, SectionHead, Pill } from "../components/UI";

const SCHEMES = [
  { icon: "🏦", name: "Mudra Loan", desc: "Loans up to ₹10 lakh for non-corporate, non-farm micro and small enterprises. Three categories: Shishu (up to ₹50k), Kishore (₹50k–₹5L), Tarun (₹5L–₹10L). No collateral for Shishu and Kishore.", link: "https://www.mudra.org.in" },
  { icon: "🚀", name: "Stand-Up India", desc: "Bank loans of ₹10 lakh to ₹1 crore for SC/ST entrepreneurs and women setting up a greenfield enterprise in manufacturing, services, agri-allied or trading sectors.", link: "https://www.standupmitra.in" },
  { icon: "👩‍👩‍👧", name: "SHG-Bank Linkage Programme", desc: "Credit for women's Self-Help Groups through NABARD. Groups of 10–20 women save collectively and access loans typically 4–8× the group corpus at low interest.", link: "https://www.nabard.org" },
  { icon: "🎨", name: "PM Vishwakarma Yojana", desc: "Support for artisans and craftspeople including skill training, a toolkit incentive, and collateral-free credit up to ₹3 lakh in two tranches at 5% interest.", link: "https://pmvishwakarma.gov.in" },
];

export default function SchemesPage() {
  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "90px 24px 60px" }}>
      <Fade>
        <SectionHead title="🏛 Government Schemes" sub="Financial support programmes for entrepreneurs in India" />
        <div style={{ display: "grid", gap: 18 }}>
          {SCHEMES.map((s, i) => (
            <Fade key={s.name} delay={i * 0.08}>
              <Card>
                <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ fontSize: 38, background: "rgba(139,124,246,0.1)", borderRadius: 14, padding: "12px 14px", flexShrink: 0 }}>{s.icon}</div>
                  <div>
                    <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 800, fontSize: 18, color: "#e8e0f0", marginBottom: 6 }}>{s.name}</h3>
                    <p style={{ color: "#8070a8", fontSize: 14, lineHeight: 1.75, marginBottom: 12 }}>{s.desc}</p>
                    <a href={s.link} target="_blank" rel="noopener noreferrer" style={{ color: "#8B7CF6", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
                      🔗 Official website →
                    </a>
                  </div>
                </div>
              </Card>
            </Fade>
          ))}
        </div>
        <div style={{ marginTop: 24 }}>
          <Pill type="info">Scheme details sourced from official government portals. Eligibility criteria and interest rates may change — always verify on the official website before applying.</Pill>
        </div>
      </Fade>
    </div>
  );
}
