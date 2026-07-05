import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

export function CTASection({ text }) {
  const { t } = useLanguage();

  return (
    <section className="cta-section">
      <h2>{text}</h2>
      <Link className="button button-light" to="/contact">{t.cta.schedule}</Link>
    </section>
  );
}
