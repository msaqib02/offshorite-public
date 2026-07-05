import { languages } from "../../data/content";
import { useLanguage } from "../../context/LanguageContext";

export function LanguageSelect({ value, onChange }) {
  const { t } = useLanguage();
  const selectId = "site-language";

  return (
    <label className="language-select" htmlFor={selectId}>
      <span>{t.common.language}</span>
      <select id={selectId} value={value} onChange={(event) => onChange(event.target.value)}>
        {Object.entries(languages).map(([key, item]) => (
          <option key={key} value={key}>{item.name}</option>
        ))}
      </select>
    </label>
  );
}
