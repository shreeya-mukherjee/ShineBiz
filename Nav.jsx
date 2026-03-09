import { useState } from "react";
import { Card, Btn, Input, Fade, SectionHead, Pill } from "../components/UI";

export default function DashboardPage() {
  const [revenue, setRevenue] = useState("28500");
  const [expenses, setExpenses] = useState("14200");
  const [products, setProducts] = useState([
    { id: 1, name: "Mango Pickle", units: 45, price: 150 },
    { id: 2, name: "Lemon Pickle", units: 32, price: 120 },
    { id: 3, name: "Chili Sauce", units: 28, price: 130 },
  ]);
  const [newP, setNewP] = useState({ name: "", units: "", price: "" });

  const pl = +revenue - +expenses;
  const margin = +revenue > 0 ? ((pl / +revenue) * 100).toFixed(1) : 0;

  const maxRev = Math.max(...products.map(p => p.units * p.price), 1);
  const BAR_COLORS = ["#8B7CF6", "#c084fc", "#f472b6"];

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "90px 24px 60px" }}>
      <Fade>
        <SectionHead title="🗂 My Dashboard" sub="Track your sales, expenses and product performance" />

        {/* P&L inputs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
          <Input label="Total Revenue This Month (₹)" type="number" value={revenue} onChange={e => setRevenue(e.target.value)} />
          <Input label="Total Expenses This Month (₹)" type="number" value={expenses} onChange={e => setExpenses(e.target.value)} />
        </div>

        {/* Summary tiles */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 14, marginBottom: 28 }}>
          {[
            { label: "Revenue", val: `₹${(+revenue).toLocaleString()}`, c: "#8B7CF6" },
            { label: "Expenses", val: `₹${(+expenses).toLocaleString()}`, c: "#f472b6" },
            { label: pl >= 0 ? "Net Profit" : "Net Loss", val: `₹${Math.abs(pl).toLocaleString()}`, c: pl >= 0 ? "#4ade80" : "#f87171" },
            { label: "Margin", val: `${margin}%`, c: "#facc15" },
          ].map((s, i) => (
            <Card key={i} style={{ textAlign: "center", padding: 18 }}>
              <div style={{ fontFamily: "Syne,sans-serif", fontWeight: 900, fontSize: 24, color: s.c }}>{s.val}</div>
              <div style={{ fontSize: 12, color: "#6050a0", marginTop: 4 }}>{s.label}</div>
            </Card>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {/* Bar chart */}
          <Card>
            <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 15, color: "#e8e0f0", marginBottom: 20 }}>Product Revenue</h3>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 14, height: 130 }}>
              {products.map((p, i) => {
                const h = Math.round((p.units * p.price / maxRev) * 110);
                return (
                  <div key={p.id} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ fontSize: 10, color: BAR_COLORS[i % 3], fontWeight: 700, marginBottom: 4 }}>₹{(p.units * p.price).toLocaleString()}</div>
                    <div style={{ width: "100%", height: h, background: `linear-gradient(to top,${BAR_COLORS[i % 3]},${BAR_COLORS[i % 3]}88)`, borderRadius: "6px 6px 0 0", transition: "height 0.8s cubic-bezier(.4,0,.2,1)" }} />
                    <div style={{ fontSize: 10, color: "#6050a0", marginTop: 5, textAlign: "center" }}>{p.name}</div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Add product */}
          <Card>
            <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 15, color: "#e8e0f0", marginBottom: 16 }}>+ Add Product Entry</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Input label="Product name" value={newP.name} onChange={e => setNewP({ ...newP, name: e.target.value })} />
              <Input label="Price (₹)" type="number" value={newP.price} onChange={e => setNewP({ ...newP, price: e.target.value })} />
              <Input label="Units sold" type="number" value={newP.units} onChange={e => setNewP({ ...newP, units: e.target.value })} />
              <Btn sm onClick={() => {
                if (newP.name && newP.price && newP.units) {
                  setProducts(prev => [...prev, { id: Date.now(), name: newP.name, units: +newP.units, price: +newP.price }]);
                  setNewP({ name: "", units: "", price: "" });
                }
              }}>Add Entry</Btn>
            </div>
          </Card>
        </div>

        {/* Product table */}
        <Card style={{ marginTop: 20 }}>
          <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 15, color: "#e8e0f0", marginBottom: 16 }}>My Products</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(139,124,246,0.15)" }}>
                {["Product", "Units Sold", "Price", "Revenue"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "8px 12px", color: "#6050a0", fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p, i) => (
                <tr key={p.id} style={{ borderBottom: "1px solid rgba(139,124,246,0.07)" }}>
                  <td style={{ padding: "10px 12px", color: "#d0c8e0" }}>{p.name}</td>
                  <td style={{ padding: "10px 12px", color: "#9080b0" }}>{p.units}</td>
                  <td style={{ padding: "10px 12px", color: "#9080b0" }}>₹{p.price}</td>
                  <td style={{ padding: "10px 12px", color: BAR_COLORS[i % 3], fontWeight: 700 }}>₹{(p.units * p.price).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {pl < 0 && (
          <Card style={{ marginTop: 20, borderColor: "#f8717140" }}>
            <h4 style={{ color: "#f87171", fontFamily: "Syne,sans-serif", fontWeight: 700, marginBottom: 10 }}>⚠️ Suggestions to Improve</h4>
            <ul style={{ color: "#9080b0", fontSize: 14, lineHeight: 2, paddingLeft: 20 }}>
              <li>Review expensive materials — bulk buying often cuts costs 20–30%</li>
              <li>Focus marketing on your highest-margin products</li>
              <li>Consider raising prices by 10–15% — handmade commands premium pricing</li>
              <li>Reduce transport costs by batching deliveries or offering local pickup</li>
            </ul>
          </Card>
        )}
      </Fade>
    </div>
  );
}
