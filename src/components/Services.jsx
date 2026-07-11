import { SERVICES } from "../data/content";
import { ServiceIcon } from "../icons";
import Reveal from "./Reveal";

function ServiceItem({ icon, title, description, index }) {
  return (
    <Reveal
      as="li"
      from={index % 2 === 0 ? "left" : "right"}
      delay={index * 80}
      className="service-item"
    >
      <div className="service-item__icon" aria-hidden="true">
        <ServiceIcon name={icon} />
      </div>
      <div>
        <h4 className="service-item__title">{title}</h4>
        <p className="service-item__desc">{description}</p>
      </div>
    </Reveal>
  );
}

function ServiceMedia({ images, title }) {
  return (
    <div className="service-card__media" aria-label={`${title} visuals`}>
      {images.map((image, index) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          className={`service-card__image service-card__image--${index + 1}`}
          loading="lazy"
        />
      ))}
    </div>
  );
}

function ServiceCard({ id, category, title, summary, images, items, index }) {
  const from = index % 2 === 0 ? "left" : "right";

  return (
    <Reveal
      as="article"
      from={from}
      delay={index * 100}
      className="service-card"
      aria-labelledby={`${id}-title`}
    >
      <ServiceMedia images={images} title={title} />
      <header className="service-card__header">
        <p className="service-card__category">{category}</p>
        <h3 id={`${id}-title`} className="service-card__title">
          {title}
        </h3>
        <p className="service-card__summary">{summary}</p>
      </header>
      <ul className="service-card__list">
        {items.map((item, itemIndex) => (
          <ServiceItem key={item.title} {...item} index={itemIndex} />
        ))}
      </ul>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="container">
        <Reveal as="header" from="bottom" className="services__header">
          <span className="section-label">{SERVICES.label}</span>
          <h2 id="services-title" className="section-title">
            {SERVICES.title}
          </h2>
          <p className="section-subtitle">{SERVICES.subtitle}</p>
        </Reveal>

        <div className="services__grid">
          {SERVICES.groups.map((group, index) => (
            <ServiceCard key={group.id} {...group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
