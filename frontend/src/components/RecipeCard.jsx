import { useState } from "react";
import { VEGETABLES } from "../data/vegetables";

function labelFor(id) {
  return VEGETABLES.find((v) => v.id === id)?.label ?? id;
}

function iconFor(id) {
  return VEGETABLES.find((v) => v.id === id)?.icon ?? "🥗";
}

function colorFor(id) {
  return VEGETABLES.find((v) => v.id === id)?.color ?? "#999";
}

function youtubeSearchUrl(title) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(title + " recipe")}`;
}

export default function RecipeCard({ recipe, onAddToCart, addedToCart }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[var(--color-ink)]/10 shadow-sm animate-[fadeUp_0.35s_ease-out]">
      <div className="bg-[var(--color-cream)] flex items-center justify-center gap-3 py-5">
        {recipe.usesFromYourPick.map((id) => (
          <span
            key={id}
            className="flex items-center justify-center w-12 h-12 rounded-full text-2xl shadow-sm"
            style={{ backgroundColor: `${colorFor(id)}40` }}
          >
            {iconFor(id)}
          </span>
        ))}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold">{recipe.title}</h3>
            <p className="text-xs text-[var(--color-ink)]/60 mt-1">
              {recipe.timeMinutes} min · uses {recipe.usesFromYourPick.map(labelFor).join(", ")}
            </p>
          </div>
          <button
            onClick={() => setExpanded((e) => !e)}
            className="text-xs font-medium text-[var(--color-forest)] whitespace-nowrap"
          >
            {expanded ? "Hide steps" : "View steps"}
          </button>
        </div>

        {expanded && (
          <>
            <ol className="mt-3 space-y-1.5 text-sm text-[var(--color-ink)]/80 list-decimal list-inside">
              {recipe.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
            <a
              href={youtubeSearchUrl(recipe.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-xs font-medium text-[var(--color-tomato)] underline"
            >
              Watch video ideas for this dish
            </a>
          </>
        )}

        {recipe.missingIngredient && (
          <div className="mt-3 flex items-center justify-between bg-[var(--color-mustard)]/15 rounded-xl px-3 py-2">
            <p className="text-xs text-[var(--color-ink)]/80">
              Add <span className="font-medium">{labelFor(recipe.missingIngredient)}</span> to make this better
            </p>
            <button
              onClick={() => onAddToCart(recipe.missingIngredient)}
              disabled={addedToCart}
              className="text-xs font-medium bg-[var(--color-tomato)] text-white rounded-lg px-3 py-1.5 disabled:opacity-50 active:scale-95 transition-transform"
            >
              {addedToCart ? "Added" : "Add to cart"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
