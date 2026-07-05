import { useState } from "react";
import { formatString, getCapabilityContent } from "../../data/content";
import { useLanguage } from "../../context/LanguageContext";

export function CapabilityExplorer({ service }) {
  const { t, language } = useLanguage();
  const [activeCapability, setActiveCapability] = useState(0);
  const capability = service.services[activeCapability];
  const detail = getCapabilityContent(service, capability, language);
  const serviceId = service.slug.replace(/[^a-z0-9]+/gi, "-").replace(/(^-|-$)/g, "");
  const activeTabId = `${serviceId}-capability-tab-${activeCapability}`;
  const panelId = `${serviceId}-capability-panel`;

  const focusCapability = (index) => {
    setActiveCapability(index);
    window.requestAnimationFrame(() => {
      document.getElementById(`${serviceId}-capability-tab-${index}`)?.focus();
    });
  };

  const handleCapabilityKeyDown = (event, index) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      focusCapability((index + 1) % service.services.length);
    }

    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      focusCapability((index - 1 + service.services.length) % service.services.length);
    }

    if (event.key === "Home") {
      event.preventDefault();
      focusCapability(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      focusCapability(service.services.length - 1);
    }
  };

  return (
    <div className="capability-explorer">
      <div className="capability-list" role="tablist" aria-label={formatString(t.capability.listAria, { service: service.title })}>
        {service.services.map((item, index) => (
          <button
            key={item}
            className={activeCapability === index ? "active" : ""}
            type="button"
            role="tab"
            id={`${serviceId}-capability-tab-${index}`}
            aria-selected={activeCapability === index}
            aria-controls={panelId}
            tabIndex={activeCapability === index ? 0 : -1}
            onClick={() => setActiveCapability(index)}
            onKeyDown={(event) => handleCapabilityKeyDown(event, index)}
          >
            {item}
          </button>
        ))}
      </div>
      <article className="capability-detail" id={panelId} role="tabpanel" aria-labelledby={activeTabId}>
        <p className="eyebrow">{t.capability.label} {String(activeCapability + 1).padStart(2, "0")}</p>
        <h3>{capability}</h3>
        <p>
          {detail.overview ||
            formatString(t.capability.overviewFallback, { service: service.navLabel.toLowerCase() })}
        </p>
        <div className="detail-columns">
          <div>
            <strong>{t.capability.whatWeDefine}</strong>
            <span>{detail.define}</span>
          </div>
          <div>
            <strong>{t.capability.businessOutcome}</strong>
            <span>{detail.outcome}</span>
          </div>
        </div>
      </article>
    </div>
  );
}
