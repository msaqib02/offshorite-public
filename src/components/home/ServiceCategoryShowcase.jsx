import { Link } from "react-router-dom";
import { serviceCategories } from "../../data/content";
import { useLanguage } from "../../context/LanguageContext";

export function ServiceCategoryShowcase() {
  const { services, t } = useLanguage();

  return (
    <section className="category-showcase reveal-on-scroll" aria-label={t.common.serviceCategoriesAria}>
      {t.categories.map((category, index) => (
        <article className="category-panel" key={category.name}>
          <div>
            <p className="eyebrow">{category.name}</p>
            <h3>{category.summary}</h3>
          </div>
          <div className="category-links">
            {serviceCategories[index].slugs.map((slug) => {
              const service = services.find((item) => item.slug === slug);
              return service ? <Link key={slug} to={slug}>{service.navLabel}</Link> : null;
            })}
          </div>
        </article>
      ))}
    </section>
  );
}
