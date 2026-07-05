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

const catalogs = { en, es, fr, ar, de, pt, hi, zh, ru, ur };

export function getCatalog(language) {
  return catalogs[language] || catalogs.en;
}
