import { business } from "@/data/site";

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{business.language} • Free quotes</p>
          <h1>Landscaping & yard renovations done right in Kennewick.</h1>
          <p className="hero-lead">
            From sprinkler repairs and vinyl fencing to rock, sod, curbing and full backyard cleanups,
            {" "}{business.name} helps homeowners get their yards back in shape.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={business.phoneHref}>Call for a Free Quote</a>
            <a className="btn btn-secondary" href="#work">See Recent Work</a>
          </div>
          <div className="mini-proof" aria-label="Business highlights">
            <span>100% Recommended</span>
            <span>Local Tri-Cities Business</span>
            <span>Sprinklers • Sod • Rock • Fencing</span>
          </div>
        </div>

        <aside className="hero-card" aria-label="Contact card">
          <img src="/images/vinyl-fence-work-3.jpg" alt="Finished white vinyl fence by Albert's Granite and Landscaping" />
          <div>
            <p className="card-label">Call or message today</p>
            <h2>{business.shortName}</h2>
            <p>{business.cityLine}</p>
          </div>
          <div className="contact-lines">
            <a href={business.phoneHref}>{business.phone}</a>
            <a href={business.emailHref}>{business.email}</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
