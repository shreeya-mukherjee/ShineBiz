require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth");
const ideasRoutes = require("./routes/ideas");
const financeRoutes = require("./routes/finance");
const marketplaceRoutes = require("./routes/marketplace");
const mentorRoutes = require("./routes/mentor");
const brandingRoutes = require("./routes/branding");

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/auth", authRoutes);
app.use("/ideas", ideasRoutes);
app.use("/finance", financeRoutes);
app.use("/marketplace", marketplaceRoutes);
app.use("/mentor", mentorRoutes);
app.use("/branding", brandingRoutes);

// Health check
app.get("/health", (req, res) => res.json({ status: "ok", message: "ShineBiz API running" }));

// 404
app.use((req, res) => res.status(404).json({ error: "Route not found" }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 4000;

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/shinebiz")
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    console.log("💡 Starting server without DB (some features unavailable)");
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  });
