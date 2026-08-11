import express from "express";
import { matchRecipes } from "../mock/recipeMatcher.js";

const router = express.Router();
const USE_LIVE_API = process.env.USE_LIVE_API === "true";

router.post("/", async (req, res) => {
  try {
    const { vegetables, maxTimeMinutes } = req.body;
    if (!Array.isArray(vegetables) || vegetables.length === 0) {
      return res.status(400).json({ error: "Select at least one vegetable." });
    }

    if (USE_LIVE_API) {
      // Live mode: call Claude instead of the mock bank.
      // Kept separate so flipping USE_LIVE_API=true in .env is the only
      // change needed — no route/frontend changes required.
      const { askClaudeForJSON } = await import("../claudeClient.js");
      const systemPrompt = `Generate up to 3 quick recipes using mostly the given vegetables, each under the given time limit. Respond with ONLY a JSON array, each item: {id, title, timeMinutes, usesFromYourPick, steps, missingIngredient}. missingIngredient is one extra vegetable (not in the list) that would improve the dish, or null.`;
      const userPrompt = `Vegetables: ${vegetables.join(", ")}. Max time: ${maxTimeMinutes} minutes.`;
      const recipes = await askClaudeForJSON(systemPrompt, userPrompt);
      return res.json({ recipes, source: "live" });
    }

    const recipes = matchRecipes(vegetables, maxTimeMinutes);
    res.json({ recipes, source: "mock" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
