import { HERO } from "../data/content";
import AnchorLink from "./AnchorLink";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__content">
          <Reveal as="h1" from="left" id="hero-title" className="hero__title">
            {HERO.title}
          </Reveal>
          <Reveal as="p" from="right" delay={120} className="hero__subtitle">
            {HERO.subtitle}
          </Reveal>
          <Reveal as="div" from="bottom" delay={240} className="hero__actions">
            <AnchorLink href={HERO.primaryCta.href} className="btn btn--primary">
              {HERO.primaryCta.label}
            </AnchorLink>
            <AnchorLink href={HERO.secondaryCta.href} className="btn btn--outline">
              {HERO.secondaryCta.label}
            </AnchorLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
