import { business } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">Free quote</p>
          <h2>Need sprinkler repair, sod, rock, fencing or a yard renovation?</h2>
          <p>
            Call Albert's Granite & Landscaping LLC or send a quick message with your name, location and a few details about the project.
          </p>
          <div className="contact-card-list">
            <a href={business.phoneHref}>
              <span>Phone</span>
              <strong>{business.phone}</strong>
            </a>
            <a href={business.emailHref}>
              <span>Email</span>
              <strong>{business.email}</strong>
            </a>
            <div>
              <span>Location</span>
              <strong>{business.address}</strong>
            </div>
          </div>
        </div>

        <form className="quote-form" action={business.emailHref} method="post" encType="text/plain">
          <label>
            Name
            <input name="name" type="text" placeholder="Your name" />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" placeholder="Best phone number" />
          </label>
          <label>
            Project type
            <select name="projectType" defaultValue="">
              <option value="" disabled>Choose one</option>
              <option>Landscaping / yard renovation</option>
              <option>Sprinkler repair</option>
              <option>Vinyl fencing</option>
              <option>Rock, gravel or curbing</option>
              <option>Sod installation</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Project details
            <textarea name="details" rows={5} placeholder="Tell us what you need help with" />
          </label>
          <button className="btn btn-primary" type="submit">Request Quote</button>
          <p className="form-note">Demo form uses email. A real site can connect this to a proper quote form.</p>
        </form>
      </div>
    </section>
  );
}
