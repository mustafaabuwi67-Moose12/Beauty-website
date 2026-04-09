export type IngredientHit = {
  term: string;
  reason: string;
  concern: "fragrance" | "essential-oil" | "common-irritant";
};

export type CheckerResult = {
  hits: IngredientHit[];
  safeCount: number;
  totalCount: number;
};

const WATCHLIST: IngredientHit[] = [
  {
    term: "parfum",
    reason: "Generic fragrance blend; often avoided for sensitive skin.",
    concern: "fragrance"
  },
  {
    term: "fragrance",
    reason: "Added scent ingredient; common trigger in reactive skin.",
    concern: "fragrance"
  },
  {
    term: "linalool",
    reason: "Fragrance allergen that can oxidize and irritate some users.",
    concern: "fragrance"
  },
  {
    term: "limonene",
    reason: "Fragrance component linked with irritation in sensitive skin.",
    concern: "fragrance"
  },
  {
    term: "citronellol",
    reason: "Fragrance allergen found in perfumed skincare formulas.",
    concern: "fragrance"
  },
  {
    term: "geraniol",
    reason: "Fragrance allergen that may trigger redness or itchiness.",
    concern: "fragrance"
  },
  {
    term: "lavender oil",
    reason: "Essential oil used for scent; can be irritating for some skin types.",
    concern: "essential-oil"
  },
  {
    term: "peppermint oil",
    reason: "Essential oil that may feel cooling but can disrupt compromised barriers.",
    concern: "essential-oil"
  },
  {
    term: "eucalyptus globulus leaf oil",
    reason: "Essential oil fragrance component with sensitization risk.",
    concern: "essential-oil"
  },
  {
    term: "sd alcohol 40-b",
    reason: "Drying alcohol that may worsen sensitivity in mature skin.",
    concern: "common-irritant"
  }
];

export function parseIngredients(rawText: string): string[] {
  return rawText
    .split(/,|\n|;/g)
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

export async function runFragranceCheck(rawText: string): Promise<CheckerResult> {
  // Simulate network delay to demonstrate loading state.
  await new Promise((resolve) => setTimeout(resolve, 650));

  const ingredients = parseIngredients(rawText);

  if (ingredients.length === 0) {
    throw new Error("Please paste at least one ingredient.");
  }

  if (ingredients.length > 250) {
    throw new Error("Too many ingredients. Please paste a smaller list.");
  }

  const hits = WATCHLIST.filter((watch) =>
    ingredients.some((ingredient) => ingredient.includes(watch.term))
  );

  return {
    hits,
    totalCount: ingredients.length,
    safeCount: ingredients.length - hits.length
  };
}
