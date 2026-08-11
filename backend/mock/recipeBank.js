// A small hand-written recipe bank. Each recipe lists the vegetables it
// uses (by id, matching the frontend's vegetable grid), a time estimate,
// and short steps. This stands in for what a real LLM call would generate.

export const VEGETABLES = [
  { id: "onion", label: "Onion" },
  { id: "tomato", label: "Tomato" },
  { id: "potato", label: "Potato" },
  { id: "spinach", label: "Spinach" },
  { id: "carrot", label: "Carrot" },
  { id: "capsicum", label: "Capsicum" },
  { id: "cauliflower", label: "Cauliflower" },
  { id: "peas", label: "Peas" },
  { id: "garlic", label: "Garlic" },
  { id: "mushroom", label: "Mushroom" },
  { id: "broccoli", label: "Broccoli" },
  { id: "beans", label: "Beans" },
];

// Instead of hand-writing every recipe, we combine a small set of cooking
// "styles" (curry, sabzi, stir-fry, etc.) with vegetable pairs and triples.
// This generates 100+ genuinely distinct recipes from ~7 templates, rather
// than hardcoding a hundred near-duplicate objects.

const STYLES = [
  { key: "curry", suffix: "curry", timeMinutes: 18,
    steps: (names) => [
      `Chop ${names.join(", ")} into bite-sized pieces.`,
      "Saute the aromatics until soft and fragrant.",
      `Add ${names[names.length - 1]}, cook until it breaks down slightly.`,
      "Cover, simmer until everything is tender, then season.",
    ] },
  { key: "sabzi", suffix: "sabzi", timeMinutes: 15,
    steps: (names) => [
      `Dice ${names.join(" and ")} into small, even pieces.`,
      "Heat oil, add whole spices if you have them.",
      "Add the vegetables, stir to coat.",
      "Cover and cook on low until tender, then season.",
    ] },
  { key: "stir-fry", suffix: "stir fry", timeMinutes: 10,
    steps: (names) => [
      `Slice ${names.join(", ")} into thin, similar-sized pieces.`,
      "Heat oil on high until shimmering.",
      "Add the firmest vegetable first, then the rest.",
      "Toss 4-5 minutes, keeping some crunch, then season.",
    ] },
  { key: "saute", suffix: "saute", timeMinutes: 8,
    steps: (names) => [
      `Roughly chop ${names.join(" and ")}.`,
      "Saute garlic or onion (if using) until fragrant.",
      `Add ${names.join(" and ")}, cook until just softened.`,
      "Season and serve immediately.",
    ] },
  { key: "soup", suffix: "soup", timeMinutes: 15,
    steps: (names) => [
      `Roughly chop ${names.join(", ")}.`,
      "Simmer in water or stock until soft, about 10 minutes.",
      "Blend until smooth.",
      "Season and serve warm.",
    ] },
  { key: "poriyal", suffix: "poriyal", timeMinutes: 15,
    steps: (names) => [
      `Finely chop ${names.join(" and ")}.`,
      "Temper with mustard seeds if available, then onion.",
      "Add the vegetables, cover, cook until tender.",
      "Finish with grated coconut if you have it.",
    ] },
  { key: "bhaji", suffix: "bhaji", timeMinutes: 12,
    steps: (names) => [
      `Chop ${names.join(", ")}.`,
      "Saute onion until soft.",
      `Add ${names.join(" and ")}, cook until softened.`,
      "Season and serve.",
    ] },
];

function styleFor(ids) {
  // Deterministic pick so the same combination always maps to the same
  // style (not random) — keeps results stable across repeated searches.
  const hash = ids.join("").split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return STYLES[hash % STYLES.length];
}

function labelOf(id) {
  return VEGETABLES.find((v) => v.id === id)?.label ?? id;
}

function buildRecipe(ids) {
  const style = styleFor(ids);
  const names = ids.map(labelOf);
  return {
    id: `${ids.join("-")}-${style.key}`,
    title: `${names.join(" ")} ${style.suffix}`,
    uses: ids,
    optional: [],
    timeMinutes: style.timeMinutes,
    steps: style.steps(names),
  };
}

function generateRecipeBank() {
  const ids = VEGETABLES.map((v) => v.id);
  const recipes = [];
  const seen = new Set();

  const addUnique = (combo) => {
    const key = [...combo].sort().join("|");
    if (seen.has(key)) return;
    seen.add(key);
    recipes.push(buildRecipe(combo));
  };

  // Every 2-vegetable pairing — the bulk of the coverage (66 for 12 veg).
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      addUnique([ids[i], ids[j]]);
    }
  }

  // A round of 3-vegetable combinations (each vegetable with its two
  // circular neighbours) to add richer, more specific matches on top.
  for (let i = 0; i < ids.length; i++) {
    addUnique([ids[i], ids[(i + 1) % ids.length], ids[(i + 2) % ids.length]]);
    addUnique([ids[i], ids[(i + 3) % ids.length], ids[(i + 4) % ids.length]]);
    addUnique([ids[i], ids[(i + 5) % ids.length], ids[(i + 6) % ids.length]]);
  }

  return recipes;
}

export const RECIPES = generateRecipeBank();
