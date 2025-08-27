export default function IdealClient() {
  const bullets = [
    "Open to creative ideas and smart experiments",
    "Collaborative and transparent — we build with you",
    "Entrepreneurial spirit — bias to ship and learn",
    "Values systems over one-offs",
    "Cares about measurable outcomes"
  ];
  return (
    <section id="ideal-client" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <header className="mb-6">
          <h2 className="text-2xl font-semibold md:text-3xl">Our ideal client</h2>
          <p className="mt-2 text-paper/80">We don’t focus on a single industry. We work best with people who are open to creative ideas, collaboration, and have an entrepreneurial spirit.</p>
        </header>
        <ul className="grid gap-3 text-sm text-paper/90 md:grid-cols-2">
          {bullets.map((b) => (<li key={b} className="card">{b}</li>))}
        </ul>
      </div>
    </section>
  );
}
