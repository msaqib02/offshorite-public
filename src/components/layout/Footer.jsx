import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "../../data/content";
import { useLanguage } from "../../context/LanguageContext";
import offshoriteLogo from "../../assets/offshorite-logo.webp";

export function Footer() {
  const { t, services, cmsPlatforms } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-company">
          <Link className="footer-logo" to="/" aria-label={t.common.homeAriaLabel}>
            <img className="footer-brand-logo" src={offshoriteLogo} alt={t.common.brandName} />
          </Link>
          <p>{t.footer.summary}</p>
        </div>
        <div>
          <h2>{t.footer.quick}</h2>
          <Link to="/">{t.nav.home}</Link>
          <Link to="/about">{t.nav.about}</Link>
          <Link to="/services">{t.nav.services}</Link>
          <Link to="/contact">{t.nav.contact}</Link>
          <Link to="/blog">{t.nav.blog}</Link>
        </div>
        <div>
          <h2>{t.common.coreServices}</h2>
          {services.slice(0, 9).map((service) => <Link key={service.slug} to={service.slug}>{service.navLabel}</Link>)}
        </div>
        <div>
          <h2>{t.common.cmsPlatforms}</h2>
          {cmsPlatforms.map((platform) => <Link key={platform.slug} to={platform.slug}>{platform.navLabel}</Link>)}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>
    </footer>
  );
}
