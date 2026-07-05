import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

export function ServiceGrid({ services, detailed = false }) {
  const { t } = useLanguage();

  return (
    <section className={detailed ? "service-grid detailed" : "service-grid"}>
      {services.map((service) => (
        <article className="service-card" key={service.slug}>
          <span>{service.navLabel}</span>
          <h2>{service.title}</h2>
          <p>{service.summary}</p>
          {detailed && (
            <ul>
              {service.services.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          <Link to={service.slug}>{t.cta.learn}</Link>
        </article>
      ))}
    </section>
  );
}
