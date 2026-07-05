import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

export function Breadcrumbs({ items = [] }) {
  const { t } = useLanguage();

  if (!items.length) return null;

  return (
    <nav className="breadcrumbs" aria-label={t.common.breadcrumbNav}>
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.path}>
              {isLast ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link to={item.path}>{item.name}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
