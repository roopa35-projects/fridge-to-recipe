# Fridge to Recipe — Veggie Picker

Tap the vegetables you have, set a time budget, get matching recipes.
Each recipe can suggest one missing ingredient with a mock "add to cart"
button — a stand-in for a basket-growth / upsell feature in a real
grocery or cloud-kitchen app.

## Cost: $0 by default
The backend runs in **mock mode** (`USE_LIVE_API=false` in `.env`) —
recipes come from a small hand-written recipe bank matched against your
selections, no Claude API calls, no cost. Flip `USE_LIVE_API=true` and
add a real `ANTHROPIC_API_KEY` if you ever want a live-generation demo.

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env   # already defaults to mock mode
npm run dev
```
Runs on `http://localhost:3002`.

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5174` (or whatever Vite reports), proxies
`/api/*` to the backend.

## The product/PM angle
This isn't just a recipe generator — the "missing ingredient → add to
cart" prompt on each recipe is the actual feature being demonstrated:
an AI-driven basket-growth mechanic, the same pattern grocery/quick-
commerce apps use. See PRD.md for the business case (cost-per-call vs.
estimated AOV lift) framing to use when presenting this.

## Architecture
Same pattern as other demos in this portfolio: React frontend never
holds an API key; a thin Express backend sits in between. Here it also
carries a feature flag (`USE_LIVE_API`) so the AI layer is swappable
without touching the frontend — the same pattern real teams use to
control LLM cost during development.
