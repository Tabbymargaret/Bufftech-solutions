import { TESTIMONIALS } from "../data/content";

function RatingStars() {
  return (
    <div className="testimonial-card__rating" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials reveal-on-scroll" aria-labelledby="testimonials-title">
      <div className="container">
        <header className="testimonials__header">
          <span className="section-label">{TESTIMONIALS.label}</span>
          <h2 id="testimonials-title" className="section-title">
            {TESTIMONIALS.title}
          </h2>
          <p className="section-subtitle">{TESTIMONIALS.subtitle}</p>
        </header>

        <div className="testimonials__grid">
          {TESTIMONIALS.items.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className="testimonial-card"
              style={{ "--reveal-delay": `${index * 120}ms` }}
            >
              <RatingStars />
              <p className="testimonial-card__quote">“{testimonial.quote}”</p>
              <footer className="testimonial-card__author">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
