import { technologyLogos, toolLogos } from "../../data/content";
import { useLanguage } from "../../context/LanguageContext";

function MarqueeRow({ eyebrow, title, items, reverse = false }) {
  const repeatedItems = [...items, ...items];

  return (
    <section className="logo-marquee-row" aria-label={title}>
      <div className="logo-marquee-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className={reverse ? "logo-marquee reverse" : "logo-marquee"}>
        <div className="logo-marquee-track">
          {repeatedItems.map((item, index) => (
            <span className="logo-pill" key={`${item.name}-${index}`}>
              <span className="logo-mark" aria-hidden="true">{item.mark}</span>
              <span>{item.name}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TechToolMarquee() {
  const { t } = useLanguage();

  return (
    <div className="tech-tool-marquees reveal-on-scroll">
      <MarqueeRow eyebrow={t.home.technologyEyebrow} title={t.home.technologyTitle} items={technologyLogos} />
      <MarqueeRow eyebrow={t.home.toolchainEyebrow} title={t.home.toolchainTitle} items={toolLogos} reverse />
    </div>
  );
}
