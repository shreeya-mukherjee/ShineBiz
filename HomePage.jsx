import { useState } from "react";
import { Card, Btn, Input, Badge, Fade, SectionHead, Pill } from "../components/UI";
import api from "../utils/api";

export default function FinancePage() {
  const [form, setForm] = useState({ materialCost: "", packagingCost: "", transportCost: "", sellingPrice: "", monthlySales: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const f = k => e => setForm({ ...form, [k]: e.target.value });

  const calculate = async () => {
    setLoading(true); setError("");
    try {
      const data = await api.post("finance/calculate", form);
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const healthColor = { Excellent: "#4ade80", Good: "#a3e635", Fair: "#facc15", "Needs Review": "#f87171" };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "90px 24px 60px" }}>
      <Fade>
        <SectionHead title="📐 Budget Planner" sub="Accurate cost, profit and break-even analysis." />
        <Card>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16, marginBottom: 20 }}>
            <Input label="Material Cost (₹)" type="number" placeholder="0" value={form.materialCost} onChange={f("materialCost")} />
            <Input label="Packaging Cost (₹)" type="number" placeholder="0" value={form.packagingCost} onChange={f("packagingCost")} />
            <Input label="Transport Cost (₹)" type="number" placeholder="0" value={form.transportCost} onChange={f("transportCost")} />
            <Input label="Selling Price / Unit (₹)" type="number" placeholder="0" value={form.sellingPrice} onChange={f("sellingPrice")} />
            <Input label="Monthly Units Sold" type="number" placeholder="0" value={form.monthlySales} onChange={f("monthlySales")} />
          </div>
          {error && <Pill type="error">{error}</Pill>}
          <div style={{ marginTop: 16 }}>
            <Btn onClick={calculate} disabled={loading}>{loading ? "Calculating…" : "📊 Calculate"}</Btn>
          </div>
        </Card>
      </Fade>

      {result && (
        <Fade delay={0.1}>
          <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 16 }}>
            {[
              { label: "Production Cost / Unit", val: `₹${result.totalProductionCost}`, c: "#8B7CF6" },
              { label: "Profit / Unit", val: `₹${result.profitPerUnit}`, c: result.profitPerUnit >= 0 ? "#4ade80" : "#f87171" },
              { label: "Monthly Revenue", val: `₹${result.monthlyRevenue?.toLocaleString()}`, c: "#c084fc" },
              { label: "Monthly Profit", val: `₹${result.monthlyProfit?.toLocaleString()}`, c: result.monthlyProfit >= 0 ? "#4ade80" : "#f87171" },
              { label: "Profit Margin", val: `${result.profitMarginPercent}%`, c: "#f472b6" },
              { label: "Break-Even Units", val: result.breakEvenUnits ?? "N/A", c: "#facc15" },
            ].map((r, i) => (
              <Card key={i} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 900, fontSize: 24, color: r.c, marginBottom: 6 }}>{r.val}</div>
                <div style={{ fontSize: 12, color: "#7060a0" }}>{r.label}</div>
              </Card>
            ))}
          </div>
          <Card style={{ marginTop: 20, borderColor: (healthColor[result.businessHealth] || "#8B7CF6") + "40" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Badge color={healthColor[result.businessHealth] || "#8B7CF6"}>Business Health: {result.businessHealth}</Badge>
            </div>
            {result.businessHealth === "Needs Review" && (
              <p style={{ marginTop: 12, fontSize: 14, color: "#9080b0", lineHeight: 1.8 }}>
                Your selling price is below production cost. Try increasing the selling price, buying materials in bulk, or reducing packaging spend.
              </p>
            )}
            {result.businessHealth !== "Needs Review" && (
              <p style={{ marginTop: 12, fontSize: 14, color: "#9080b0", lineHeight: 1.8 }}>
                {result.profitMarginPercent >= 40
                  ? "Excellent margins! Focus on scaling monthly volume to maximise profits."
                  : "Good start — consider bulk material purchases and premium packaging to push margins above 40%."}
              </p>
            )}
          </Card>
        </Fade>
      )}
    </div>
  );
}
