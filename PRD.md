# PRD: Fridge to Recipe — AI-Driven Basket Growth Demo

**Owner:** Swaroopa | **Status:** MVP Draft | **Version:** 1.0

---

## 1. Problem Statement
Two separate problems, one product:
- **User problem:** People with a handful of random vegetables on hand don't know what they can realistically cook in the time they have, and generic recipe search returns dishes needing ingredients they don't own.
- **Business problem:** Grocery and quick-commerce apps (Blinkit, Zepto, Instacart-style) want higher average order value (AOV), but most upsell prompts feel like generic ads ("customers also bought") rather than something the user actually needs in the moment.

## 2. Goal
Show how an AI feature can serve the user (a real recipe they can cook right now) and the business (a natural, need-based upsell) in the same interaction — not as two separate features bolted together.

## 3. Core User Flow
1. User taps vegetable chips they have — each shows a colorful icon badge beside its name.
2. User sets a time budget (10 / 15 / 20 / 30 min).
3. App returns up to 3 recipes, ranked by how many of the selected vegetables each one uses.
4. Each recipe card shows a colored icon banner for its ingredients, a "watch video ideas" link (opens a live YouTube search, not a hardcoded video), and expandable steps.
5. Each recipe may show one missing ingredient that would improve the dish, with a mock "Add to cart" button.

## 3a. Recipe Bank — Template-Based Generation
Rather than hand-writing recipes one by one, the mock bank is generated from **7 cooking-style templates** (curry, sabzi, stir-fry, saute, soup, poriyal, bhaji) combined programmatically with every 2- and 3-vegetable combination across the 12 tracked vegetables. This produces **102 distinct recipes** from a fraction of the code a hand-written list would need, and guarantees coverage for both common pairings (tomato + potato) and unusual ones (mushroom + beans) — a gap the original hand-written 6-recipe version had.

**Why this matters for the interview narrative:** it's a stronger engineering story than a hardcoded list — a small, reusable template set combined with real ingredient data, conceptually similar to how a rules engine or a lightweight content-generation system would work, and it sets up a clean segue to where a live LLM call adds value beyond what templates can cover (truly novel or unusual combinations).

## 3b. Images and Video — Handled Without External Dependencies
- **Images:** each recipe shows colored icon badges (built from the vegetable data itself, each vegetable given a real-world-matching color) rather than fetched food photography. This avoids both licensing risk and the maintenance burden of broken image links over time.
- **Video:** each recipe links to a live YouTube *search* for its name (`youtube.com/results?search_query=...`), not a single hardcoded video URL. This is always valid and free, whereas a specific video link would eventually break as content changes.

## 4. The Business Case — Why This Is a PM Story, Not Just a Build

**The mechanic:** Every recipe recommendation is an opportunity to surface exactly one missing ingredient — not a random cross-sell, but the one item that completes a dish the user has already shown intent to cook. This is upsell timed to genuine need, which converts differently than generic "frequently bought together" placements.

**Illustrative unit economics (for the interview narrative — not measured data):**

| Metric | Assumption | Why it matters |
|---|---|---|
| Cost per recipe generation (live AI mode) | ~₹1–3 per call (Sonnet-class pricing) | This is the FinOps lens — cost has to stay well below the value it drives |
| Baseline conversion on generic upsell banners | ~1–2% (industry range for non-contextual placements) | The comparison point |
| Hypothesis: conversion on need-based, in-context upsell | Meaningfully higher — even 5–8% would be a strong lift, still directionally conservative versus published contextual-recommendation benchmarks | This is the number a real pilot would need to validate |
| Average missing-ingredient item value | ₹20–40 (a single vegetable/spice add-on) | Small ticket size, but high frequency if usage is habitual |
| Takeaway framing | "A ₹1–3 AI cost sits in front of a ₹20–40 incremental cart add — the unit economics work even at a modest conversion lift, and cost stays fixed regardless of basket size." | This is the sentence to say in an interview |

**The mock-mode decision as a PM signal:** Building this demo in mock mode (no live API calls) by default, with a feature flag to switch to live generation, mirrors how a real team would actually ship this — validate the UX and conversion hypothesis cheaply before turning on paid inference at scale. That sequencing decision is itself worth narrating in an interview.

## 5. Success Metrics (for a real launch)
- Conversion rate on the "Add to cart" upsell prompt (primary)
- Incremental AOV per session that includes an add-to-cart action
- Cost per recipe generation vs. incremental revenue per generation (unit economics ratio)
- Recipe completion rate (did the user expand steps — a proxy for whether the match felt relevant)

## 6. Demo Script (for interviews)
1. Open the installed app, tap 3-4 vegetables, pick a time budget, tap "Find recipes."
2. Point out the ranking logic — the top recipe uses the most of what you picked.
3. Tap "Add to cart" on the missing-ingredient prompt — narrate this as the upsell mechanic, not just a feature toggle.
4. Explain the mock/live architecture: this runs at ₹0 today; flipping one flag turns on live AI generation once the UX is validated — the same staged rollout a real team would use.
5. State the unit economics sentence from section 4 above.

**This is fully demoable in under 3 minutes, live, with zero cost and zero network risk (mock mode, no external API dependency).**

---

## 7. Tech Stack
Same pattern as the earlier build in this portfolio — see `README.md` for exact versions:
- Frontend: React + Vite + Tailwind, PWA-installable
- Backend: Node/Express, holds the (optional) API key, never exposed to the browser
- AI layer: swappable via `USE_LIVE_API` env flag — mock recipe bank by default, real Claude API call available on request

## 8. Repo Structure
```
veggie-recipes/
├── frontend/                  # React + Vite + Tailwind PWA
│   ├── src/components/        # VegetableGrid (colorful chips), TimeSlider, RecipeCard
│   └── src/data/vegetables.js # 12 vegetables, each with icon + real-world color
├── backend/
│   ├── mock/
│   │   ├── recipeBank.js      # template-based generator — 102 recipes, $0
│   │   └── recipeMatcher.js   # ranks matches by ingredient overlap
│   ├── routes/recipes.js      # switches between mock and live based on env flag
│   ├── claudeClient.js        # only invoked in live mode
│   └── .env.example
└── README.md
```

## 9. Out of Scope for MVP
- Real cart/checkout integration (the "Add to cart" is a UI-only mock)
- Real grocery inventory or pricing data
- User accounts or saved preferences
- Live AI generation is available but not the default — cost control by design

---

*Prepared as a portfolio/demo project. Business-case figures are illustrative assumptions for interview narrative, not measured production data — say so if asked directly.*
