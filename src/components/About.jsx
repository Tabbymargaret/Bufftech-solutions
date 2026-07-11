import { ABOUT } from "../data/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="container about__inner">
        <Reveal as="div" from="left" className="about__text">
          <span className="section-label">{ABOUT.label}</span>
          <h2 id="about-title" className="section-title">
            {ABOUT.title}
          </h2>
          <p>{ABOUT.description}</p>
        </Reveal>

        <div className="about__stats" aria-label="Company highlights">
          {ABOUT.stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              as="div"
              from={index % 2 === 0 ? "left" : "right"}
              delay={index * 90}
              className="stat"
            >
              <p className="stat__number">{stat.value}</p>
              <p className="stat__label">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
