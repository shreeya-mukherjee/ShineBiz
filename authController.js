const mongoose = require("mongoose");

const businessIdeaSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    interest: { type: String, required: true },
    skills: { type: String },
    budget: { type: String },
    location: { type: String },
    generatedIdeas: [
      {
        name: String,
        startupCost: String,
        potentialRevenue: String,
        difficulty: String,
        brandName: String,
        tagline: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("BusinessIdea", businessIdeaSchema);
