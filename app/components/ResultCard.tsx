"use client";

/**
 * Renders the advice text from Claude. The backend returns lightly-formatted
 * text (headers, numbered techniques). We parse it just enough to give it
 * structure without a full markdown library.
 */
export function ResultCard({ advice }: { advice: string }) {
  const lines = advice.split("\n").filter((l) => l.trim().length > 0);

  return (
    <div className="mt-8 ml-6 rise-in">
      <div className="rounded-xl border border-line-gray-dim bg-dawn-water/70 backdrop-blur-sm overflow-hidden">
        <div className="border-b border-line-gray-dim/60 px-6 py-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brass" />
          <span className="font-display uppercase tracking-widest text-sm text-brass">
            On the line
          </span>
        </div>
        <div className="px-6 py-5 flex flex-col gap-2.5">
          {lines.map((line, i) => (
            <Line key={i} text={line} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Line({ text }: { text: string }) {
  const clean = text.replace(/\*\*/g, "").trim();

  // Section headers like "Top Techniques:" or "Why This Works Right Now:"
  const isHeader =
    /^(top techniques|why this works|one thing to avoid)/i.test(clean) ||
    (clean.endsWith(":") && clean.length < 40);

  // Numbered or bulleted technique lines
  const isListItem = /^(\d+\.|[-•])/.test(clean);

  if (isHeader) {
    return (
      <p className="font-display uppercase tracking-wide text-brass/90 text-sm mt-2 first:mt-0">
        {clean.replace(/:$/, "")}
      </p>
    );
  }

  if (isListItem) {
    return (
      <p className="text-fog/90 text-[0.95rem] leading-relaxed pl-3 border-l-2 border-brass/40">
        {clean.replace(/^(\d+\.|[-•])\s*/, "")}
      </p>
    );
  }

  return (
    <p className="text-fog/85 text-[0.95rem] leading-relaxed">{clean}</p>
  );
}
