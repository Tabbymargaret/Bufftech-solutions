import { SERVICES } from "../data/content";
import { ServiceIcon } from "../icons";

function ServiceItem({ icon, title, description }) {
  return (
    <li className="service-item">
      <div className="service-item__icon" aria-hidden="true">
        <ServiceIcon name={icon} />
      </div>
      <div>
        <h4 className="service-item__title">{title}</h4>
        <p className="service-item__desc">{description}</p>
      </div>
    </li>
  );
}

function ServiceCard({ id, category, title, items }) {
  return (
    <article className="service-card" aria-labelledby={`${id}-title`}>
      <header className="service-card__header">
        <p className="service-card__category">{category}</p>
        <h3 id={`${id}-title`} className="service-card__title">
          {title}
        </h3>
      </header>
      <ul className="service-card__list">
        {items.map((item) => (
          <ServiceItem key={item.title} {...item} />
        ))}
      </ul>
    </article>
  );
}

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="container">
        <header className="services__header">
          <span className="section-label">{SERVICES.label}</span>
          <h2 id="services-title" className="section-title">
            {SERVICES.title}
          </h2>
          <p className="section-subtitle">{SERVICES.subtitle}</p>
        </header>

        <div className="services__grid">
          {SERVICES.groups.map((group) => (
            <ServiceCard key={group.id} {...group} />
          ))}
        </div>
      </div>
    </section>
  );
}
