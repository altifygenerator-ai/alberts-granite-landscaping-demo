const items = [
  ["100%", "recommended on Facebook"],
  ["6+", "local reviews"],
  ["English", "and Spanish"],
  ["Tri-Cities", "and nearby towns"]
];

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Trust highlights">
      <div className="container trust-grid">
        {items.map(([top, bottom]) => (
          <div className="trust-item" key={top}>
            <strong>{top}</strong>
            <span>{bottom}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
