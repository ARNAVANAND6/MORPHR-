const WORDS = ["Printed in India", "Made to order", "Layer by layer", "Free shipping over ₹999", "Built weird, built well"];

export function Ticker({ tone = "ink" }: { tone?: "ink" | "yellow" }) {
  const row = [...WORDS, ...WORDS];
  return (
    <div className={`ticker ticker-${tone}`} aria-hidden>
      <div className="ticker-track">
        {[0, 1].map((k) => (
          <span key={k} className="ticker-group">
            {row.map((w, i) => (
              <span key={i}>
                {w} <b>★</b>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
