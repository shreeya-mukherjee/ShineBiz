const mongoose = require("mongoose");

const salesDataSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    productName: { type: String, required: true },
    unitsSold: { type: Number, required: true, min: 0 },
    pricePerUnit: { type: Number, required: true, min: 0 },
    totalRevenue: { type: Number },
    expenses: { type: Number, default: 0 },
    month: { type: String }, // "2024-01"
  },
  { timestamps: true }
);

salesDataSchema.pre("save", function (next) {
  this.totalRevenue = this.unitsSold * this.pricePerUnit;
  next();
});

module.exports = mongoose.model("SalesData", salesDataSchema);
