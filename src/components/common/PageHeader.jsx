import { Breadcrumbs } from "./Breadcrumbs";
import { useLanguage } from "../../context/LanguageContext";

export function PageHeader({ title, text, eyebrow, image, breadcrumbs = [] }) {
  const { t } = useLanguage();
  const className = image ? "page-header page-header-image" : "page-header";
  const style = image ? { "--page-header-image": `url(${image})` } : undefined;

  return (
    <section className={className} style={style}>
      <div className="banner-mesh" aria-hidden="true"></div>
      <div className="banner-gloss banner-shimmer" aria-hidden="true"></div>
      <div className="banner-content">
        <Breadcrumbs items={breadcrumbs} />
        <p className="eyebrow">{eyebrow ?? t.common.brandEyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
