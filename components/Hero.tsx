'use client';
import { useEffect, useState } from 'react';
const words = ["remarkable.", "simpler.", "braver.", "measurable.", "you’ll ship."];
export default function Hero() {
  const [index, setIndex] = useState(0);
  useEffect(() => { const id = setInterval(() => setIndex(i => (i+1)%words.length), 2200); return () => clearInterval(id); }, []);
  return (
    <section className="relative grid min-h-[90vh] place-items-center px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-semibold md:text-6xl">Probably something <span className="text-accent">{words[index]}</span></h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-paper/80 md:text-lg">
          A multidisciplinary agency building brand systems, content engines, and useful digital products.
        </p>
        <div className="mt-10 flex items-center justify-center gap-3">
          <a href="#questionnaire" className="btn btn-primary">Start the conversation</a>
          <a href="#selected-work" className="btn btn-ghost">See selected work</a>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink" />
    </section>
  );
}
