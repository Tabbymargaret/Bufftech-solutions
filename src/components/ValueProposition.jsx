import { VALUE_PROPOSITION } from "../data/content";
import { ValueIcon } from "../icons";
import Reveal from "./Reveal";

export default function ValueProposition() {
  return (
    <section className="value" aria-labelledby="value-title">
      <div className="container">
        <Reveal as="header" from="bottom" className="value__header">
          <span className="section-label">{VALUE_PROPOSITION.label}</span>
          <h2 id="value-title" className="section-title">
            {VALUE_PROPOSITION.title}
          </h2>
          <p className="section-subtitle">{VALUE_PROPOSITION.subtitle}</p>
        </Reveal>

        <div className="value__grid">
          {VALUE_PROPOSITION.items.map((item, index) => (
            <Reveal
              key={item.title}
              as="article"
              from={index % 2 === 0 ? "left" : "right"}
              delay={index * 100}
              className="value-card"
            >
              <div className="value-card__icon" aria-hidden="true">
                <ValueIcon name={item.icon} />
              </div>
              <h3 className="value-card__title">{item.title}</h3>
              <p className="value-card__desc">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
