import discoveryImage from "../assets/offshorite-discovery.webp";
import { PageHeader } from "../components/common/PageHeader";
import { VisualBand } from "../components/common/VisualBand";
import { ContactForm } from "../components/contact/ContactForm";
import { CONTACT_EMAIL, GOOGLE_MAPS_URL } from "../data/content";
import siteMeta from "../data/siteMeta.json";
import { useLanguage } from "../context/LanguageContext";
import { useSeo } from "../hooks/useSeo";

export function ContactPage() {
  const { t } = useLanguage();

  const breadcrumbs = [
    { name: t.common.home, path: "/" },
    { name: t.common.contact, path: "/contact" }
  ];

  useSeo({
    title: t.seo.contactTitle,
    description: t.seo.contactDescription,
    path: "/contact",
    pageType: "contact",
    breadcrumbs
  });

  return (
    <>
      <PageHeader title={t.contact.title} text={t.contact.intro} image={discoveryImage} breadcrumbs={breadcrumbs} />
      <VisualBand
        image={discoveryImage}
        imageAlt={siteMeta.imageAlt.contactVisualBand}
        eyebrow={t.contact.visualBandEyebrow}
        title={t.contact.visualBandTitle}
        text={t.contact.visualBandText}
        compact
      />
      <section className="contact-layout">
        <ContactForm />
        <aside className="contact-card">
          <h2>{t.contact.direct}</h2>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a className="location-pin-card compact" href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" aria-label={t.common.openMapsLabel}>
            <span className="map-pin" aria-hidden="true"></span>
            <span>
              <strong>{t.common.basedInRegina}</strong>
              <small>{t.common.companyLocation}</small>
            </span>
          </a>
        </aside>
      </section>
    </>
  );
}
