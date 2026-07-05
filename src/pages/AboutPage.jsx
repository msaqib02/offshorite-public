import aboutImage from "../assets/offshorite-about.webp";
import { PageHeader } from "../components/common/PageHeader";
import { ContactForm } from "../components/contact/ContactForm";
import { GOOGLE_MAPS_URL } from "../data/content";
import { useLanguage } from "../context/LanguageContext";
import { useSeo } from "../hooks/useSeo";

export function AboutPage() {
  const { t } = useLanguage();
  const breadcrumbs = [
    { name: t.common.home, path: "/" },
    { name: t.common.about, path: "/about" }
  ];

  useSeo({
    title: t.seo.aboutTitle,
    description: t.seo.aboutDescription,
    path: "/about",
    breadcrumbs
  });

  return (
    <>
      <PageHeader title={t.about.title} text={t.about.punchline} image={aboutImage} breadcrumbs={breadcrumbs} />
      <section className="content-section two-column">
        <div className="about-copy-block">
          <p className="eyebrow">{t.about.purposeEyebrow}</p>
          <h2>{t.about.purposeTitle}</h2>
          <p className="lead">{t.about.purposeBody}</p>
          <p>{t.about.purposeBody2}</p>
        </div>
        <figure className="section-image parallax-card">
          <img src={aboutImage} alt={t.about.imageAlt} loading="lazy" />
        </figure>
      </section>
      <section className="content-section two-column reverse">
        <div className="accent-panel">
          <p className="eyebrow">{t.about.teamEyebrow}</p>
          <h2>{t.about.team}</h2>
          <div className="pill-list">
            {t.about.values.map((value) => <span key={value}>{value}</span>)}
          </div>
          <a className="location-pin-card" href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" aria-label={t.common.openMapsLabel}>
            <span className="map-pin" aria-hidden="true"></span>
            <span>
              <strong>{t.common.basedInRegina}</strong>
              <small>{t.common.companyLocation}</small>
            </span>
          </a>
        </div>
        <div className="about-copy-block">
          <p className="eyebrow">{t.about.companyEyebrow}</p>
          <h2>{t.about.companyTitle}</h2>
          <p className="lead">{t.about.companyBody}</p>
          <p>{t.about.companyBody2}</p>
          <p>{t.about.companyBody3}</p>
        </div>
      </section>
      <section className="about-vision-section reveal-on-scroll">
        <p className="eyebrow">{t.about.visionEyebrow}</p>
        <h2>{t.about.visionTitle}</h2>
        <p>{t.about.visionBody}</p>
        <p>{t.about.visionBody2}</p>
        <p>{t.about.visionBody3}</p>
      </section>
      <section className="about-contact-section">
        <div className="section-header compact">
          <p className="eyebrow">{t.about.contactEyebrow}</p>
          <h2>{t.about.contactTitle}</h2>
          <p>{t.about.contactText}</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
