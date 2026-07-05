import { Link } from "react-router-dom";
import { getCatalog } from "../../data/content";
import { useLanguage } from "../../context/LanguageContext";

export function CmsPlatformLinks() {
  const { cmsPlatforms, language } = useLanguage();
  const { cmsLinks } = getCatalog(language);

  return (
    <section className="cms-platforms reveal-on-scroll">
      <div className="section-header compact">
        <h2>{cmsLinks.title}</h2>
        <p>{cmsLinks.text}</p>
      </div>
      <div className="category-links cms-links">
        {cmsPlatforms.map((platform) => <Link key={platform.slug} to={platform.slug}>{platform.title}</Link>)}
      </div>
    </section>
  );
}
