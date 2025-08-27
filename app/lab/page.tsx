export const metadata = { title: "Lab — Probably Something", description: "Lightweight write-ups for NFC/QR/AR/Web3 experiments." };
export default function LabPage() {
  return (
    <main className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold">Lab</h1>
        <p className="mt-3 text-paper/80">A space for experiments—NFC/QR/AR flows and responsible crypto integrations. Short write-ups coming soon.</p>
        <ul className="mt-8 list-disc pl-6 text-sm text-paper/70">
          <li>Tap-to-join NFC prototype (Figma + Web demo)</li>
          <li>QR-activated microsite pattern</li>
          <li>Wallet-optional sign-in (email-first)</li>
        </ul>
      </div>
    </main>
  );
}
