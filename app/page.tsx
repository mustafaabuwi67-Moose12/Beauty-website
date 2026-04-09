import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blush to-white">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-20">
        <p className="inline-flex w-fit rounded-full bg-white px-4 py-1 text-sm font-medium text-plum shadow-sm">
          Built for women 35-50+ with sensitive or changing skin
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight text-plum sm:text-5xl">
          Check any skincare ingredient list for hidden fragrance triggers in
          seconds.
        </h1>
        <p className="max-w-2xl text-lg text-slate-700">
          Fragrance-Free Finder helps you quickly spot fragrance allergens and
          common irritants so you can shop smarter for mature, menopausal, and
          reactive skin.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/tool"
            className="rounded-lg bg-plum px-5 py-3 font-semibold text-white transition hover:bg-[#4a1f34]"
          >
            Try the ingredient checker
          </Link>
          <a
            href="https://world.openbeautyfacts.org/data"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-plum px-5 py-3 font-semibold text-plum transition hover:bg-white"
          >
            View open data source
          </a>
        </div>

        <div className="grid gap-4 pt-6 sm:grid-cols-3">
          <article className="rounded-xl bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-plum">Fast label clarity</h2>
            <p className="mt-2 text-sm text-slate-600">
              Paste an ingredient list and instantly get a plain-language risk
              summary.
            </p>
          </article>
          <article className="rounded-xl bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-plum">Age-aware focus</h2>
            <p className="mt-2 text-sm text-slate-600">
              Prioritizes concerns common in mature and perimenopausal skin
              routines.
            </p>
          </article>
          <article className="rounded-xl bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-plum">Ready to monetize</h2>
            <p className="mt-2 text-sm text-slate-600">
              Expand into affiliate-safe product alternatives and SEO comparison
              pages.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
