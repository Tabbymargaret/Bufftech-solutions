import { FOOTER, SITE } from "../data/content";
import { IconPhone, IconLocation, IconWhatsApp } from "../icons";

export default function Footer() {
  return (
    <footer id="contact" className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <p className="footer__brand-name">{SITE.name}</p>
            <p className="footer__tagline">{SITE.tagline}</p>
            <p className="footer__desc">{FOOTER.description}</p>
          </div>

          <div className="footer__contact">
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
                onclick="gtag('event', 'whatsapp_reachout', { 'transport_type': 'beacon' });" // Google Analytics Event
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconWhatsApp />
                {FOOTER.whatsappLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">{FOOTER.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
