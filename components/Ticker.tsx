const items = [
  "Saugwalzen",
  "Saugwalzenmäntel",
  "Presswalzen",
  "Breitstreckwalzen",
  "Tamboure",
  "bis 2.500 m/min",
  "bis Ø 2.200 mm",
  "DIN EN ISO 9001",
  "Made by MWN",
  "seit 1909",
  "Tieflochbohren",
  "Wuchten & Schleifen",
  "weltweiter Service",
];

export default function Ticker() {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-ink-line bg-ink-soft py-4">
      <div className="ticker-track">
        {row.map((it, i) => (
          <span key={i} className="flex items-center text-sm font-medium uppercase tracking-wider text-white/45">
            <span className="px-6">{it}</span>
            <span className="text-brand-400">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
