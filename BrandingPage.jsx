import { useState, useEffect } from "react";
import { Card, Btn, Input, Select, Badge, Fade, SectionHead, Pill } from "../components/UI";
import api from "../utils/api";

const DEMO = [
  { _id: "1", name: "Homemade Mango Pickles", price: 150, city: "Jaipur", category: "Food", sellerName: "Priya S.", description: "Traditional rajasthani aam ka achar, cold-pressed mustard oil.", emoji: "🥭" },
  { _id: "2", name: "Handwoven Silk Scrunchies", price: 80, city: "Chennai", category: "Accessories", sellerName: "Lakshmi R.", description: "Kanjivaram silk off-cuts turned into gorgeous accessories.", emoji: "🎀" },
  { _id: "3", name: "Chili Garlic Sauce", price: 120, city: "Mumbai", category: "Food", sellerName: "Fatima K.", description: "No preservatives. Roasted garlic & Kashmiri chili blend.", emoji: "🌶️" },
  { _id: "4", name: "Terracotta Earrings", price: 250, city: "Jaipur", category: "Jewelry", sellerName: "Anita V.", description: "Hand-painted tribal motifs, lightweight.", emoji: "🪆" },
  { _id: "5", name: "Banana Walnut Cake", price: 350, city: "Bengaluru", category: "Bakery", sellerName: "Deepa N.", description: "Eggless, 500g loaf, made to order.", emoji: "🍰" },
  { _id: "6", name: "Herbal Hair Oil", price: 200, city: "Lucknow", category: "Beauty", sellerName: "Reshma B.", description: "Bhringraj, amla & brahmi infused. 100ml.", emoji: "🌿" },
];

const CATS = ["All", "Food", "Accessories", "Jewelry", "Bakery", "Beauty", "Crafts"];

export default function MarketplacePage() {
  const [products, setProducts] = useState(DEMO);
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", price: "", city: "", category: "Food", description: "" });
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.get("marketplace/products")
      .then(d => { if (d.products?.length) setProducts(d.products); })
      .catch(() => {}); // fall through to demo data
  }, []);

  const filtered = filter === "All" ? products : products.filter(p => p.category === filter);

  const addProduct = async () => {
    if (!form.name || !form.price || !form.city) { setError("Name, price, and city are required."); return; }
    try {
      const data = await api.post("marketplace/products", form);
      setProducts(p => [data.product, ...p]);
      setForm({ name: "", price: "", city: "", category: "Food", description: "" });
      setShowForm(false);
      setMsg("Product listed successfully.");
    } catch {
      // optimistic local add without auth
      setProducts(p => [{ ...form, _id: Date.now().toString(), price: +form.price, sellerName: "You", emoji: "🌟" }, ...p]);
      setShowForm(false);
      setMsg("Listed locally (sign in to publish publicly).");
    }
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "90px 24px 60px" }}>
      <Fade>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: "Syne,sans-serif", fontWeight: 900, fontSize: "clamp(1.8rem,4vw,2.4rem)", color: "#fff" }}>🛍 Marketplace</h1>
            <p style={{ color: "#7060a0", marginTop: 4 }}>Browse handmade products from home-based entrepreneurs</p>
          </div>
          <Btn sm onClick={() => setShowForm(v => !v)}>+ List a Product</Btn>
        </div>

        {msg && <Pill type="success" style={{ marginBottom: 20 }}>{msg}</Pill>}

        {showForm && (
          <Card style={{ marginBottom: 28 }}>
            <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, color: "#e8e0f0", marginBottom: 16 }}>Add Your Product</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12 }}>
              <Input label="Product name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <Input label="Price (₹)" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
              <Input label="City" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
              <Select label="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {["Food", "Accessories", "Jewelry", "Bakery", "Beauty", "Crafts", "Tailoring"].map(c => <option key={c}>{c}</option>)}
              </Select>
            </div>
            <div style={{ marginTop: 12 }}>
              <Input label="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="What makes your product special?" />
            </div>
            {error && <Pill type="error" style={{ marginTop: 10 }}>{error}</Pill>}
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <Btn sm onClick={addProduct}>✅ Publish</Btn>
              <Btn sm ghost onClick={() => { setShowForm(false); setError(""); }}>Cancel</Btn>
            </div>
          </Card>
        )}

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{
              padding: "7px 18px", borderRadius: 50, fontSize: 13, fontWeight: 500, cursor: "pointer", border: "1px solid",
              borderColor: filter === c ? "#8B7CF6" : "rgba(139,124,246,0.2)",
              background: filter === c ? "#8B7CF6" : "transparent",
              color: filter === c ? "#fff" : "#9080b0", transition: "all 0.2s",
            }}>{c}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 18 }}>
          {filtered.map((p, i) => (
            <Fade key={p._id} delay={i * 0.04}>
              <Card>
                <div style={{ fontSize: 52, textAlign: "center", background: "rgba(139,124,246,0.08)", borderRadius: 14, padding: "16px 0", marginBottom: 14 }}>{p.emoji || "📦"}</div>
                <Badge color="#8B7CF6">{p.category}</Badge>
                <h3 style={{ fontFamily: "Syne,sans-serif", fontWeight: 700, fontSize: 16, color: "#e8e0f0", margin: "10px 0 6px" }}>{p.name}</h3>
                <p style={{ fontSize: 12, color: "#6050a0", lineHeight: 1.6, marginBottom: 12 }}>{p.description}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(139,124,246,0.12)", paddingTop: 12 }}>
                  <span style={{ fontFamily: "Syne,sans-serif", fontWeight: 900, fontSize: 20, color: "#c084fc" }}>₹{p.price}</span>
                  <span style={{ fontSize: 12, color: "#7060a0" }}>📍 {p.city || "India"}</span>
                </div>
                <div style={{ fontSize: 12, color: "#5040a0", marginTop: 6 }}>by {p.sellerName}</div>
              </Card>
            </Fade>
          ))}
        </div>
      </Fade>
    </div>
  );
}
