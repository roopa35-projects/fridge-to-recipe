import { useState } from "react";
import VegetableGrid from "./components/VegetableGrid";
import TimeSlider from "./components/TimeSlider";
import RecipeCard from "./components/RecipeCard";
import { matchRecipes } from "./lib/recipeEngine";

export default function App() {
  const [selected, setSelected] = useState([]);
  const [maxTime, setMaxTime] = useState(15);
  const [recipes, setRecipes] = useState(null);
  const [source, setSource] = useState(null);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function toggleVeg(id) {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  async function findRecipes() {
    if (selected.length === 0) {
      setError("Pick at least one vegetable first.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const matched = matchRecipes(selected, maxTime);
      setRecipes(matched);
      setSource("mock");
      if (matched.length === 0) {
        setError("No matches yet — try selecting a couple more vegetables or a longer time.");
      }
    } catch (e) {
      setError("Something went wrong finding recipes.");
    } finally {
      setLoading(false);
    }
  }

  function addToCart(ingredientId) {
    setCart((c) => (c.includes(ingredientId) ? c : [...c, ingredientId]));
  }

  return (
    <div className="min-h-screen px-4 py-8 max-w-md mx-auto">
      <header className="mb-6 text-center">
        <h1 className="font-display text-3xl font-semibold text-[var(--color-forest)]">
          Fridge to Recipe
        </h1>
        <p className="text-sm text-[var(--color-ink)]/60 mt-1">
          Tap what you've got. Get something you can actually cook.
        </p>
        {source && (
          <p className="text-[10px] uppercase tracking-wide text-[var(--color-ink)]/40 mt-2">
            {source === "mock" ? "Demo mode — no live AI calls" : "Live AI mode"}
          </p>
        )}
      </header>

      <section className="mb-5">
        <h2 className="text-sm font-medium text-[var(--color-ink)]/70 mb-2">
          What do you have?
        </h2>
        <VegetableGrid selected={selected} onToggle={toggleVeg} />
      </section>

      <section className="mb-5">
        <h2 className="text-sm font-medium text-[var(--color-ink)]/70 mb-2">
          How much time?
        </h2>
        <TimeSlider value={maxTime} onChange={setMaxTime} />
      </section>

      <button
        onClick={findRecipes}
        disabled={loading}
        className="w-full bg-[var(--color-forest)] text-white font-display font-semibold rounded-2xl py-3 mb-5 active:scale-95 transition-transform disabled:opacity-50"
      >
        {loading ? "Finding recipes..." : "Find recipes"}
      </button>

      {error && (
        <p className="text-sm text-[var(--color-tomato)] text-center mb-4">{error}</p>
      )}

      {recipes && recipes.length > 0 && (
        <div className="space-y-3">
          {recipes.map((r) => (
            <RecipeCard
              key={r.id}
              recipe={r}
              onAddToCart={addToCart}
              addedToCart={cart.includes(r.missingIngredient)}
            />
          ))}
        </div>
      )}

      {cart.length > 0 && (
        <div className="mt-6 bg-[var(--color-forest)]/10 rounded-2xl p-3 text-center">
          <p className="text-xs text-[var(--color-forest)] font-medium">
            {cart.length} item{cart.length > 1 ? "s" : ""} added to cart from recipe suggestions
          </p>
        </div>
      )}
    </div>
  );
}
