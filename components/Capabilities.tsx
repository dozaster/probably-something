export default function Capabilities() {
  const items = [
    { title: "Brand Systems", body: "Design systems, identity kits, voice & tone, guidelines that travel from pitch decks to packaging." },
    { title: "Content Systems", body: "Modular templates, social patterns, landing frameworks, CMS models—so publishing is a habit, not a hurdle." },
    { title: "Digital Products", body: "Strategy, UX, UI, prototypes, and production builds. Web apps, marketing sites, portals, and dashboards." },
    { title: "Experiments", body: "NFC & QR flows, AR try-ons, real-world activations, and responsible crypto integrations where it actually helps." },
    { title: "Data & Enablement", body: "Analytics wiring, dashboards, and lightweight AI tooling that make decisions faster and clearer." }
  ];
  return (
    <section id="what-we-do" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10">
          <h2 className="text-2xl font-semibold md:text-3xl">We make the complex feel obvious—and shippable.</h2>
          <p className="mt-2 text-paper/70">We don’t do everything. We make everything <span className="text-accent">work</span> together.</p>
        </header>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <article key={it.title} className="card">
              <h3 className="text-lg font-semibold">{it.title}</h3>
              <p className="mt-2 text-sm text-paper/80">{it.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
