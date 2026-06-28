import { business, serviceAreas } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <strong>{business.name}</strong>
          <p>{business.tagline}</p>
          <p>{business.cityLine}</p>
        </div>
        <div>
          <span>Contact</span>
          <a href={business.phoneHref}>{business.phone}</a>
          <a href={business.emailHref}>{business.email}</a>
        </div>
        <div>
          <span>Service Area</span>
          <p>{serviceAreas.slice(0, 6).join(" • ")}</p>
        </div>
      </div>
    </footer>
  );
}
