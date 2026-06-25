import { HERO } from "../data/content";
import AnchorLink from "./AnchorLink";

export default function Hero() {
  return (
    <section className="hero reveal-on-scroll" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__content">
          <h1 id="hero-title" className="hero__title">
            {HERO.title}
          </h1>
          <p className="hero__subtitle">{HERO.subtitle}</p>
          <div className="hero__actions">
            <AnchorLink href={HERO.primaryCta.href} className="btn btn--primary">
              {HERO.primaryCta.label}
            </AnchorLink>
            <AnchorLink href={HERO.secondaryCta.href} className="btn btn--outline">
              {HERO.secondaryCta.label}
            </AnchorLink>
          </div>
        </div>
      </div>
    </section>
  );
}
