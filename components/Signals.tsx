export default function Signals() {
  const quotes = [
    { q: "Launch-ready decks in 72 hours", a: "Startup Partner" },
    { q: "+38% sign-ups after streamlining the funnel", a: "Coffee Brand" },
    { q: "A system we can actually use", a: "Creative Director" }
  ];
  const chips = ["20+ brands guided", "6-week average to ship", "0 drama policy"];
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-semibold md:text-3xl">Small signals. Big confidence.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {quotes.map(({ q, a }) => (
            <figure key={q} className="card">
              <blockquote className="text-sm text-paper/90">“{q}”</blockquote>
              <figcaption className="mt-3 text-xs text-paper/60">— {a}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {chips.map((c) => <span key={c} className="chip">{c}</span>)}
        </div>
      </div>
    </section>
  );
}
