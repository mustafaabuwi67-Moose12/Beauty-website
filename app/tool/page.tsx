"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { runFragranceCheck, type CheckerResult } from "@/lib/mockData";

const SAMPLE = `Water, Glycerin, Cetearyl Alcohol, Niacinamide, Parfum, Linalool, Citronellol, Sodium Hyaluronate`;

export default function ToolPage() {
  const [ingredients, setIngredients] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckerResult | null>(null);

  const score = useMemo(() => {
    if (!result || result.totalCount === 0) return null;
    return Math.round((result.safeCount / result.totalCount) * 100);
  }, [result]);

  async function onAnalyze() {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await runFragranceCheck(ingredients);
      setResult(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-white px-6 py-10">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold text-plum">
            Fragrance-Free Ingredient Checker
          </h1>
          <Link href="/" className="text-sm font-medium text-plum underline">
            Back to landing page
          </Link>
        </div>

        <p className="text-slate-700">
          Paste ingredients from any product label. This MVP uses seeded logic
          today and can later switch to Open Beauty Facts lookups/API enrichment.
        </p>

        <label className="flex flex-col gap-2">
          <span className="font-medium text-slate-800">Ingredient list</span>
          <textarea
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="Paste comma-separated ingredients..."
            className="h-40 rounded-lg border border-slate-300 p-3 outline-none focus:border-plum"
          />
        </label>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={onAnalyze}
            disabled={isLoading}
            className="rounded-lg bg-plum px-5 py-2.5 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Analyzing..." : "Analyze ingredients"}
          </button>
          <button
            onClick={() => setIngredients(SAMPLE)}
            className="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold text-slate-700"
          >
            Load sample
          </button>
          <button
            onClick={() => {
              setIngredients("");
              setResult(null);
              setError(null);
            }}
            className="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold text-slate-700"
          >
            Clear
          </button>
        </div>

        {!isLoading && !error && !result && (
          <section className="rounded-xl border border-dashed border-slate-300 p-5 text-slate-600">
            Empty state: paste an ingredient list to get a sensitivity-focused
            result.
          </section>
        )}

        {isLoading && (
          <section className="rounded-xl border border-slate-200 p-5">
            <p className="font-medium text-plum">Loading analysis...</p>
            <p className="text-sm text-slate-600">
              Checking against seeded fragrance and irritant markers.
            </p>
          </section>
        )}

        {error && (
          <section className="rounded-xl border border-rose-300 bg-rose-50 p-5">
            <p className="font-semibold text-rose-700">Error state</p>
            <p className="text-sm text-rose-700">{error}</p>
          </section>
        )}

        {result && (
          <section className="space-y-4 rounded-xl border border-slate-200 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold text-plum">
                Results for {result.totalCount} ingredients
              </h2>
              <p className="rounded-full bg-blush px-3 py-1 text-sm font-semibold text-plum">
                Comfort score: {score}%
              </p>
            </div>

            {result.hits.length === 0 ? (
              <div className="rounded-lg bg-emerald-50 p-4 text-emerald-800">
                No common fragrance markers detected in this seeded check.
              </div>
            ) : (
              <div className="space-y-3">
                {result.hits.map((hit) => (
                  <article
                    key={hit.term}
                    className="rounded-lg border border-amber-200 bg-amber-50 p-4"
                  >
                    <p className="font-semibold uppercase tracking-wide text-amber-800">
                      {hit.term}
                    </p>
                    <p className="text-sm text-amber-900">{hit.reason}</p>
                  </article>
                ))}
              </div>
            )}

            <p className="text-xs text-slate-500">
              Educational only, not medical advice. Next step: map ingredient
              IDs and claims from Open Beauty Facts API.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
