import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { LanguageSelect } from "../common/LanguageSelect";
import offshoriteLogo from "../../assets/offshorite-logo.webp";

export function Header() {
  const { t, language, setLanguage, services, cmsPlatforms } = useLanguage();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenus = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  const closeServicesOnBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setServicesOpen(false);
    }
  };

  return (
    <header className="site-header">
      <Link className="brand" to="/" onClick={closeMenus} aria-label={t.common.homeAriaLabel}>
        <img className="brand-logo" src={offshoriteLogo} alt={t.common.brandName} />
      </Link>
      <button className="menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={t.common.openMenu}>
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav className={open ? "main-nav is-open" : "main-nav"} aria-label={t.common.mainNav}>
        <NavLink to="/" onClick={closeMenus}>{t.nav.home}</NavLink>
        <div
          className={servicesOpen ? "nav-services is-open" : "nav-services"}
          onMouseEnter={() => setServicesOpen(true)}
          onMouseLeave={() => setServicesOpen(false)}
          onFocus={() => setServicesOpen(true)}
          onBlur={closeServicesOnBlur}
        >
          <NavLink
            to="/services"
            onClick={closeMenus}
            aria-haspopup="true"
            aria-expanded={servicesOpen}
            aria-controls="services-menu"
          >
            {t.nav.services}
          </NavLink>
          <div className="services-menu" id="services-menu" aria-label={t.common.coreServices}>
            {services.map((service) => (
              <Link key={service.slug} to={service.slug} onClick={closeMenus}>{service.navLabel}</Link>
            ))}
            {cmsPlatforms.map((platform) => (
              <Link key={platform.slug} to={platform.slug} onClick={closeMenus}>{platform.navLabel}</Link>
            ))}
          </div>
        </div>
        <NavLink to="/about" onClick={closeMenus}>{t.nav.about}</NavLink>
        <NavLink to="/blog" onClick={closeMenus}>{t.nav.blog}</NavLink>
        <NavLink to="/contact" onClick={closeMenus}>{t.nav.contact}</NavLink>
        <LanguageSelect value={language} onChange={setLanguage} />
        <Link className="button" to="/contact" onClick={closeMenus}>{t.cta.primary}</Link>
      </nav>
    </header>
  );
}
