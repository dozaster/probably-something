export default function Questionnaire() {
  return (
    <section id="questionnaire" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <h2 className="text-2xl font-semibold md:text-3xl">Two minutes. Zero fluff.</h2>
          <p className="mt-2 text-paper/70">Tell us what you're exploring. We'll reply with a short POV and relevant examples.</p>
        </header>
        <form className="grid gap-4" method="post" action="/api/submit">
          <input type="hidden" name="type" value="questionnaire" />
          <fieldset className="card">
            <legend className="text-sm font-semibold">What do you need?</legend>
            <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2">
              {["Brand system / identity","Content & social patterns","Website / product build","Experiment / activation (NFC, QR, AR)","Analytics / dashboard / AI helper"].map((label, idx) => (
                <label key={idx} className="inline-flex items-center gap-2 text-sm">
                  <input type="checkbox" name="needs" value={label} />
                  <span>{label}</span>
                </label>
              ))}
              <label className="col-span-full grid gap-2 text-sm">
                <span>Other</span>
                <input name="other" className="rounded-xl border border-line bg-transparent p-3" />
              </label>
            </div>
          </fieldset>
          <fieldset className="card grid gap-3">
            <legend className="text-sm font-semibold">Project shape</legend>
            <div className="flex flex-wrap gap-4 text-sm">
              {["Idea","In progress","Fire drill"].map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input type="radio" name="shape" value={v} />
                  <span>{v}</span>
                </label>
              ))}
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <div className="text-sm font-semibold">Timing</div>
                <div className="mt-1 flex flex-wrap gap-4 text-sm">
                  {["ASAP","This quarter","This year"].map((v) => (
                    <label key={v} className="inline-flex items-center gap-2">
                      <input type="radio" name="timing" value={v} />
                      <span>{v}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold">Budget posture</div>
                <div className="mt-1 flex flex-wrap gap-4 text-sm">
                  {["Scoping","Fixed","Venture-backed"].map((v) => (
                    <label key={v} className="inline-flex items-center gap-2">
                      <input type="radio" name="budget" value={v} />
                      <span>{v}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </fieldset>
          <label className="grid gap-2 text-sm">
            <span>Success looks like…</span>
            <input name="success" className="rounded-xl border border-line bg-transparent p-3" />
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm">
              <span>Name</span>
              <input name="name" required className="rounded-xl border border-line bg-transparent p-3" />
            </label>
            <label className="grid gap-2 text-sm">
              <span>Email</span>
              <input type="email" name="email" required className="rounded-xl border border-line bg-transparent p-3" />
            </label>
          </div>
          <label className="grid gap-2 text-sm">
            <span>Company</span>
            <input name="company" className="rounded-xl border border-line bg-transparent p-3" />
          </label>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" name="consent" defaultChecked />
            <span>Send me selected materials if relevant</span>
          </label>
          <button type="submit" className="btn btn-primary">Start the conversation</button>
        </form>
      </div>
    </section>
  );
}
