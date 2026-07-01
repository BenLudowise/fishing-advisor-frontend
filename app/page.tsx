import { AdviceForm } from "./components/AdviceForm";

export default function Home() {
  return (
    <main className="flex-1 w-full px-5 py-12 sm:py-20">
      <header className="max-w-2xl mx-auto mb-12 pl-6">
        <p className="font-display uppercase tracking-[0.25em] text-brass text-sm mb-3">
          Fishing Advisor
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-700 leading-[0.95] uppercase text-fog">
          What should I
          <br />
          <span className="text-brass">throw right now?</span>
        </h1>
        <p className="mt-5 text-fog/70 text-base max-w-md leading-relaxed">
          Tell us the water, your target, and the conditions. Get the technique,
          the lure, and the presentation that&apos;s actually working — plus why
          it works, in plain terms.
        </p>
      </header>

      <AdviceForm />

      <footer className="max-w-2xl mx-auto mt-20 pl-6">
        <p className="text-line-gray-dim text-xs">
          Advice is generated and won&apos;t replace local knowledge. Always
          check your regional regulations and licenses.
        </p>
      </footer>
    </main>
  );
}
