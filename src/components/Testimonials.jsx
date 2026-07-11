import { TESTIMONIALS } from "../data/content";
import Reveal from "./Reveal";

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
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <Reveal as="header" from="bottom" className="testimonials__header">
          <span className="section-label">{TESTIMONIALS.label}</span>
          <h2 id="testimonials-title" className="section-title">
            {TESTIMONIALS.title}
          </h2>
          <p className="section-subtitle">{TESTIMONIALS.subtitle}</p>
        </Reveal>

        <div className="testimonials__grid">
          {TESTIMONIALS.items.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              as="article"
              from={index % 2 === 0 ? "left" : "right"}
              delay={index * 120}
              className="testimonial-card"
            >
              <RatingStars />
              <p className="testimonial-card__quote">"{testimonial.quote}"</p>
              <footer className="testimonial-card__author">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
