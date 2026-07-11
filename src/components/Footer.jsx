import { FOOTER, SITE } from "../data/content";
import { IconPhone, IconLocation, IconWhatsApp } from "../icons";
import Reveal from "./Reveal";

export default function Footer() {
  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "whatsapp_reachout", { transport_type: "beacon" });
    }
  };

  return (
    <footer id="contact" className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          <Reveal as="div" from="left" className="footer__brand">
            <p className="footer__brand-name">{SITE.name}</p>
            <p className="footer__tagline">{SITE.tagline}</p>
            <p className="footer__desc">{FOOTER.description}</p>
          </Reveal>

          <Reveal as="div" from="right" delay={150} className="footer__contact">
            <p className="footer__contact-title">Get in Touch</p>
            <ul className="footer__contact-list">
              <li className="footer__contact-item">
                <IconPhone />
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
              <li className="footer__contact-item">
                <IconLocation />
                <span>{SITE.location}</span>
              </li>
            </ul>

            <div className="footer__cta-wrap">
              <a
                href={SITE.whatsappHref}
                className="btn btn--whatsapp"
                onClick={handleWhatsAppClick}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconWhatsApp />
                {FOOTER.whatsappLabel}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal as="div" from="bottom" delay={200} className="footer__bottom">
          <p className="footer__copyright">{FOOTER.copyright}</p>
        </Reveal>
      </div>
    </footer>
  );
}
