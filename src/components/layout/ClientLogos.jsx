import { useLanguage } from "../../context/LanguageContext";
import { clientLogos } from "../../data/content";

function ClientMark({ client, gradientId }) {
  if (client.mark === "cloud") {
    return (
      <>
        <path className="client-logo-shape" d="M22 50h36c9 0 16-7 16-16s-7-16-16-16c-4-9-13-14-24-11-8 2-14 9-15 18C11 27 6 33 6 40c0 6 6 10 16 10Z" fill={`url(#${gradientId})`} />
        <path className="client-logo-line" d="M22 38h34M28 29h24M31 47h18" />
        <circle className="client-logo-dot" cx="61" cy="25" r="4" />
      </>
    );
  }

  if (client.mark === "flow") {
    return (
      <>
        <path className="client-logo-shape" d="M9 44c19-24 36 20 58-12" fill="none" stroke={`url(#${gradientId})`} strokeWidth="13" strokeLinecap="round" />
        <path className="client-logo-line" d="M48 25h18v18" />
        <circle className="client-logo-dot" cx="14" cy="44" r="6" />
        <circle className="client-logo-dot" cx="67" cy="32" r="6" />
      </>
    );
  }

  if (client.mark === "z") {
    return (
      <>
        <path className="client-logo-shape" d="M13 15h52L20 66h53" fill="none" stroke={`url(#${gradientId})`} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <path className="client-logo-line" d="M24 30h27M34 50h27" />
      </>
    );
  }

  if (client.mark === "x") {
    return (
      <>
        <path className="client-logo-shape" d="M16 16 65 66M65 16 16 66" fill="none" stroke={`url(#${gradientId})`} strokeWidth="12" strokeLinecap="round" />
        <circle className="client-logo-dot" cx="40" cy="41" r="8" />
      </>
    );
  }

  if (client.mark === "cash") {
    return (
      <>
        <circle className="client-logo-shape" cx="40" cy="41" r="31" fill={`url(#${gradientId})`} />
        <path className="client-logo-line" d="M40 22v38M51 29H34c-6 0-10 3-10 8s4 8 10 8h12c6 0 10 3 10 8s-4 8-10 8H27" />
      </>
    );
  }

  return (
    <>
      <rect className="client-logo-shape" x="10" y="11" width="60" height="60" rx="18" fill={`url(#${gradientId})`} />
      <path className="client-logo-line" d="M23 52V30h34v22M30 30v-9M50 30v-9M30 61v-9M50 61v-9" />
      <circle className="client-logo-dot" cx="30" cy="30" r="4" />
      <circle className="client-logo-dot" cx="50" cy="52" r="4" />
    </>
  );
}

function ClientLogo({ client, index, duplicate = false }) {
  const titleId = `${client.id}-${index}-title`;
  const gradientId = `${client.id}-${index}-gradient`;

  return (
    <article className={`client-logo-card tone-${client.tone}`} aria-label={duplicate ? undefined : client.name} aria-hidden={duplicate ? "true" : undefined}>
      <svg className="client-logo-svg" viewBox="0 0 260 92" role="img" aria-labelledby={duplicate ? undefined : titleId}>
        {!duplicate && <title id={titleId}>{client.name}</title>}
        <defs>
          <linearGradient id={gradientId} x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        <g transform="translate(6 6)">
          <ClientMark client={client} gradientId={gradientId} />
        </g>
        <text x="96" y="47" className="client-logo-name">{client.name}</text>
      </svg>
    </article>
  );
}

export function ClientLogos() {
  const { t } = useLanguage();

  return (
    <section className="client-logos-section reveal-on-scroll" aria-labelledby="client-logos-title">
      <div className="client-logos-copy">
        <p className="eyebrow">{t.clients.eyebrow}</p>
        <h2 id="client-logos-title">{t.clients.title}</h2>
        <p>{t.clients.text}</p>
      </div>
      <div className="client-logo-scroller" aria-label={t.clients.carouselLabel}>
        <div className="client-logo-track">
          {clientLogos.map((client, index) => <ClientLogo key={client.name} client={client} index={index} />)}
          {clientLogos.map((client, index) => <ClientLogo key={`${client.name}-duplicate`} client={client} index={index + clientLogos.length} duplicate />)}
        </div>
      </div>
    </section>
  );
}
