const Anthropic = require("@anthropic-ai/sdk");

const SYSTEM_PROMPT = `You are ShineBiz AI Mentor — a warm, practical business coach specialising in Indian women's home-based micro-businesses (pickles, snacks, jewelry, tailoring, bakery, beauty products, crafts).

Guidelines:
- Give concise, actionable advice (3-5 sentences max per response)
- Use INR (₹) for all pricing examples
- Be encouraging and specific, not generic
- If a question is outside business/entrepreneurship, gently redirect
- Respond in English only`;

const FALLBACK = {
  pickle: "For homemade pickles: Start with 3–4 signature recipes. Price = cost × 2.5 (e.g. cost ₹80 → sell at ₹200). Sell via WhatsApp groups and local kitty parties. Get FSSAI registration (free under ₹12L/year turnover). Package in glass jars with handwritten labels for premium appeal.",
  snack: "Homemade snacks work best when you focus on ONE signature product first. Show the making process on Instagram Reels — authenticity sells. Price at 2x ingredient cost minimum. Bulk orders for offices and events are your highest-margin channel.",
  price: "Pricing formula: Total Cost = Ingredients + Packaging + Your Time (minimum ₹100/hr). Set price = Total Cost × 2.5 minimum. Create 3 tiers (Basic / Standard / Premium) — Premium always sells and raises your perceived value.",
  marketing: "The golden rule: show the process. Post 3× per week — 1 product photo, 1 behind-the-scenes, 1 customer testimonial. Set up a free WhatsApp Business catalog today. Ask every customer for a photo review in exchange for a small discount next time.",
  default: "Start small, validate your product with 10 real customers, collect honest feedback, improve, then scale. Your authenticity is your biggest advantage — customers love buying from real people with real stories. What specific aspect would you like help with: pricing, marketing, or product strategy?",
};

const getFallback = (msg) => {
  const l = msg.toLowerCase();
  if (l.includes("pickle") || l.includes("achar")) return FALLBACK.pickle;
  if (l.includes("snack") || l.includes("food") || l.includes("bak")) return FALLBACK.snack;
  if (l.includes("price") || l.includes("cost") || l.includes("profit")) return FALLBACK.price;
  if (l.includes("market") || l.includes("sell") || l.includes("instagram")) return FALLBACK.marketing;
  return FALLBACK.default;
};

exports.chat = async (req, res) => {
  const { message, history = [] } = req.body;
  if (!message?.trim()) return res.status(400).json({ error: "message is required" });

  if (process.env.ANTHROPIC_API_KEY) {
    try {
      const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
      const messages = [
        ...history.map((h) => ({ role: h.role, content: h.content })),
        { role: "user", content: message },
      ];

      const response = await client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages,
      });

      return res.json({ reply: response.content[0].text, source: "ai" });
    } catch (err) {
      console.error("Mentor AI error:", err.message);
    }
  }

  res.json({ reply: getFallback(message), source: "fallback" });
};
