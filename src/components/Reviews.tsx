import { reviews } from "@/data/site";

export default function Reviews() {
  return (
    <section id="reviews" className="section section-light">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2>Homeowners already trust the work.</h2>
          </div>
          <p>
            These short review cards help turn Facebook recommendations into on-page proof for people who find the business through Google.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="stars" aria-label="Five star review">★★★★★</div>
              <p>“{review.quote}”</p>
              <footer>
                <strong>{review.name}</strong>
                <span>{review.date}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
