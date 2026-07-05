import ar from "./ar.json";
import de from "./de.json";
import en from "./en.json";
import es from "./es.json";
import fr from "./fr.json";
import hi from "./hi.json";
import pt from "./pt.json";
import ru from "./ru.json";
import ur from "./ur.json";
import zh from "./zh.json";
import siteMeta from "../siteMeta.json";

export const ogLocales = {
  en: "en_CA",
  es: "es_ES",
  fr: "fr_CA",
  ar: "ar_SA",
  de: "de_DE",
  pt: "pt_BR",
  hi: "hi_IN",
  zh: "zh_CN",
  ru: "ru_RU",
  ur: "ur_PK"
};

function deepMerge(base, overlay) {
  const result = { ...base };
  for (const [key, value] of Object.entries(overlay)) {
    if (value && typeof value === "object" && !Array.isArray(value) && base[key] && typeof base[key] === "object" && !Array.isArray(base[key])) {
      result[key] = deepMerge(base[key], value);
    } else if (value !== undefined) {
      result[key] = value;
    }
  }
  return result;
}

const baseEnglish = deepMerge(en, {
  seo: {
    homeTitle: siteMeta.title,
    homeDescription: siteMeta.description,
    homeKeywords: siteMeta.keywords
  }
});

const translations = { en: baseEnglish, es, fr, ar, de, pt, hi, zh, ru, ur };

export function getCopy(language) {
  const locale = translations[language] || translations.en;
  return language === "en" ? locale : deepMerge(translations.en, locale);
}

export function formatString(template, vars = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? "");
}
