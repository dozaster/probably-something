'use client';
import { useState } from 'react';
const previews = [
  { t: "Rebuilt a category pitch in two weeks—won the room." },
  { t: "From chaos to a content engine: 1 system, 10 channels." },
  { t: "Scanning collectibles to AR in minutes, not months." }
];
export default function SelectedWork() {
  const [open, setOpen] = useState(false);
  return (
    <section id="selected-work" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">Our best work is better in context.</h2>
            <p className="mt-2 text-paper/70">Select previews are shown below. Request access for full case studies.</p>
          </div>
          <button onClick={() => setOpen(true)} className="btn btn-primary">Request access</button>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {previews.map((p, i) => (
            <article key={i} className="card">
              <div className="aspect-video rounded-xl bg-white/5 blur-locked" />
              <h3 className="mt-4 text-sm text-paper/90">{p.t}</h3>
            </article>
          ))}
        </div>
      </div>
      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-3xl border border-line/70 bg-ink p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold">Request access to selected materials</h3>
              <button onClick={() => setOpen(false)} className="btn btn-ghost">Close</button>
            </div>
            <form className="mt-4 grid gap-4" method="post" action="/api/submit">
              <input type="hidden" name="type" value="materials" />
              <label className="grid gap-2 text-sm">
                <span>Name</span>
                <input name="name" required className="rounded-xl border border-line bg-transparent p-3" />
              </label>
              <label className="grid gap-2 text-sm">
                <span>Email</span>
                <input type="email" name="email" required className="rounded-xl border border-line bg-transparent p-3" />
              </label>
              <label className="grid gap-2 text-sm">
                <span>Company / Project</span>
                <input name="company" className="rounded-xl border border-line bg-transparent p-3" />
              </label>
              <label className="grid gap-2 text-sm">
                <span>What you’re trying to achieve</span>
                <textarea name="goal" rows={3} className="rounded-xl border border-line bg-transparent p-3" />
              </label>
              <fieldset className="grid gap-2">
                <legend className="text-sm">Preferred examples</legend>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {["decks","one-pagers","design-systems","prototypes","activations"].map(v => (
                    <label key={v} className="inline-flex items-center gap-2">
                      <input type="checkbox" name="examples" value={v} />
                      <span>{v.replace('-', ' ')}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" name="nda" />
                <span>NDA needed</span>
              </label>
              <button className="btn btn-primary" type="submit">Send request</button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
