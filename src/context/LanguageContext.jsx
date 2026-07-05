import { createContext, useContext, useMemo, useState } from "react";
import { getCmsPlatforms, getCopy, getServices, languages } from "../data/content";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: getCopy(language),
      meta: languages[language],
      services: getServices(language),
      cmsPlatforms: getCmsPlatforms(language)
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
