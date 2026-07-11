import { NAV_LINKS, SITE } from "../data/content";
import { useMobileNav } from "../hooks/useMobileNav";
import officialLogo from "../assets/official logo.svg";
import AnchorLink from "./AnchorLink";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const { isOpen, toggle, close, toggleRef } = useMobileNav();

  return (
    <header className="header" role="banner">
      <div className="container header__inner">
        <AnchorLink href="#" className="header__logo" aria-label={`${SITE.name} — Home`}>
          <img src={officialLogo} alt={SITE.name} className="header__logo-image" />
        </AnchorLink>

        <nav className="header__nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <AnchorLink key={link.href} href={link.href} className="header__link">
              {link.label}
            </AnchorLink>
          ))}
        </nav>

        <div className="header__actions">
          <ThemeToggle />
          <AnchorLink href="#contact" className="btn btn--primary btn--nav header__cta">
            Get Free Quote
          </AnchorLink>

          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            onClick={toggle}
          >
            <span className="menu-toggle__bar" />
            <span className="menu-toggle__bar" />
            <span className="menu-toggle__bar" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        className={`mobile-nav${isOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        hidden={!isOpen}
      >
        <ul className="mobile-nav__list">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <AnchorLink
                href={link.href}
                className="mobile-nav__link"
                onNavigate={close}
              >
                {link.label}
              </AnchorLink>
            </li>
          ))}
        </ul>
        <AnchorLink
          href="#contact"
          className="btn btn--primary mobile-nav__cta"
          onNavigate={close}
        >
          Get Free Quote
        </AnchorLink>
      </nav>
    </header>
  );
}
