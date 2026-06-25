import { ABOUT } from "../data/content";

export default function About() {
  return (
    <section id="about" className="about reveal-on-scroll" aria-labelledby="about-title">
      <div className="container about__inner">
        <div className="about__text">
          <span className="section-label">{ABOUT.label}</span>
          <h2 id="about-title" className="section-title">
            {ABOUT.title}
          </h2>
          <p>{ABOUT.description}</p>
        </div>

        <div className="about__stats" aria-label="Company highlights">
          {ABOUT.stats.map((stat) => (
            <div key={stat.label} className="stat">
              <p className="stat__number">{stat.value}</p>
              <p className="stat__label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
