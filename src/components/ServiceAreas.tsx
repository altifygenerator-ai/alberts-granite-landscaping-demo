import { business, serviceAreas } from "@/data/site";

export default function ServiceAreas() {
  return (
    <section className="section section-green">
      <div className="container area-grid">
        <div>
          <p className="eyebrow">Service area</p>
          <h2>Landscaping help across Kennewick and nearby Tri-Cities communities.</h2>
          <p>
            Based in Kennewick and serving Washington and Oregon communities nearby. Call to confirm availability for your project location.
          </p>
          <a className="btn btn-secondary light" href={business.phoneHref}>Check Availability</a>
        </div>
        <div className="area-list">
          {serviceAreas.map((area) => (
            <span key={area}>{area}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
