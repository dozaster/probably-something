export default function Footer() {
  return (
    <footer className="px-6 py-16">
      <div className="mx-auto max-w-5xl border-t border-line/60 pt-8 text-sm text-paper/70">
        <p className="max-w-2xl">Useful beats flashy. Systems beat sprints. Shipping beats everything.</p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <span>Probably Something® — Chicago & everywhere.</span>
          <a href="mailto:hello@probablysomething.studio" className="text-paper">hello@probablysomething.studio</a>
          <a href="#" aria-label="Instagram">Instagram</a>
          <a href="#" aria-label="LinkedIn">LinkedIn</a>
          <a href="/lab">Lab</a>
        </div>
      </div>
    </footer>
  );
}
