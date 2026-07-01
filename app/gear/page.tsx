import { GearForm } from "../components/GearForm";

export default function GearPage() {
  return (
    <main className="flex-1 w-full px-5 py-12 sm:py-20">
      <header className="max-w-2xl mx-auto mb-12 pl-6">
        <p className="font-display uppercase tracking-[0.25em] text-brass text-sm mb-3">
          Rod Combo &amp; Line
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-700 leading-[0.95] uppercase text-fog">
          What should I
          <br />
          <span className="text-brass">fish it with?</span>
        </h1>
        <p className="mt-5 text-fog/70 text-base max-w-md leading-relaxed">
          Tell us your target, technique, and budget. Get a full rod, reel, line,
          and leader recommendation that won&apos;t blow past what you want to spend.
        </p>
      </header>

      <GearForm />

      <footer className="max-w-2xl mx-auto mt-20 pl-6">
        <p className="text-line-gray-dim text-xs">
          Price ranges are estimates and will vary by retailer and region.
        </p>
      </footer>
    </main>
  );
}
