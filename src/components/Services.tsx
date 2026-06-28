import { services } from "@/data/site";

export default function Services() {
  return (
    <section id="services" className="section section-light">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Services</p>
            <h2>Clean, practical outdoor work for homes and yards.</h2>
          </div>
          <p>
            A simple site like this makes it clear what Albert's crew does, where they work and how homeowners can request a quote.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
