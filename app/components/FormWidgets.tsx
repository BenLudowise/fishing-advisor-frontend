export function Field({
  label,
  children,
  marker,
  optional,
}: {
  label: string;
  children: React.ReactNode;
  marker?: boolean;
  optional?: boolean;
}) {
  return (
    <div className="relative">
      {marker && (
        <span className="absolute -left-6 top-2.5 w-3 h-px bg-line-gray" />
      )}
      <label className="block text-xs font-medium uppercase tracking-widest text-line-gray mb-2">
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal text-line-gray-dim">(optional)</span>}
      </label>
      {children}
    </div>
  );
}

export function ChipRow({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
              active
                ? "bg-brass text-deep-water border-brass font-semibold"
                : "bg-dawn-water text-fog/80 border-line-gray-dim hover:border-line-gray"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export function MultiChipRow({
  options,
  value,
  onToggle,
}: {
  options: string[];
  value: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = value.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            className={`px-3.5 py-1.5 rounded-full text-sm border transition-colors ${
              active
                ? "bg-brass text-deep-water border-brass font-semibold"
                : "bg-dawn-water text-fog/80 border-line-gray-dim hover:border-line-gray"
            }`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
