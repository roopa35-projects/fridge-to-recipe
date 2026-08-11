import { RECIPES } from "./recipeBank.js";

/**
 * Matches recipes against selected vegetables and a time budget.
 * Also computes a "missing ingredient" upsell suggestion per recipe —
 * the one ingredient the recipe wants that the user didn't select.
 */
export function matchRecipes(selectedIds, maxTimeMinutes) {
  const scored = RECIPES.map((recipe) => {
    const overlap = recipe.uses.filter((v) => selectedIds.includes(v)).length;
    const missing = recipe.uses.filter((v) => !selectedIds.includes(v));
    return { recipe, overlap, missing };
  })
    .filter((r) => r.overlap > 0 && r.recipe.timeMinutes <= maxTimeMinutes)
    .sort((a, b) => b.overlap - a.overlap || a.recipe.timeMinutes - b.recipe.timeMinutes);

  return scored.slice(0, 3).map(({ recipe, missing }) => ({
    id: recipe.id,
    title: recipe.title,
    timeMinutes: recipe.timeMinutes,
    usesFromYourPick: recipe.uses.filter((v) => selectedIds.includes(v)),
    steps: recipe.steps,
    // Upsell hook: the first missing core ingredient, if any.
    missingIngredient: missing.length > 0 ? missing[0] : null,
  }));
}
