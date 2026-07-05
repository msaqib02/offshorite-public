import { useParams } from "react-router-dom";
import servicesImage from "../assets/offshorite-services.webp";
import { CTASection } from "../components/common/CTASection";
import { PageHeader } from "../components/common/PageHeader";
import { VisualBand } from "../components/common/VisualBand";
import { CapabilityExplorer } from "../components/services/CapabilityExplorer";
import { CmsPlatformLinks } from "../components/services/CmsPlatformLinks";
import { DemoProjects } from "../components/services/DemoProjects";
import { formatString } from "../data/content";
import siteMeta from "../data/siteMeta.json";
import { useLanguage } from "../context/LanguageContext";
import { useSeo } from "../hooks/useSeo";
import { NotFoundPage } from "./NotFoundPage";

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { t, services } = useLanguage();
  const service = services.find((item) => item.slug === `/services/${slug}`);

  const breadcrumbs = service
    ? [
        { name: t.common.home, path: "/" },
        { name: t.common.services, path: "/services" },
        { name: service.navLabel, path: service.slug }
      ]
    : [];

  useSeo({
    title: service ? formatString(t.seo.serviceTitle, { service: service.title }) : t.seo.notFoundTitle,
    description: service
      ? `${service.summary} ${t.seo.serviceDescriptionSuffix}`
      : t.seo.serviceNotFoundDescription,
    path: service?.slug || "/404",
    noIndex: !service,
    pageType: service ? "service" : undefined,
    serviceTitle: service?.title,
    breadcrumbs: service ? breadcrumbs : undefined
  });

  if (!service) return <NotFoundPage />;

  return (
    <>
      <PageHeader title={service.title} text={service.summary} image={servicesImage} breadcrumbs={breadcrumbs} />
      <VisualBand
        image={servicesImage}
        imageAlt={`${service.title} ${siteMeta.imageAlt.serviceDetailVisualBandSuffix}`}
        eyebrow={t.serviceDetail.visualBandEyebrow}
        title={formatString(t.serviceDetail.visualBandTitle, { service: service.navLabel })}
        text={t.serviceDetail.visualBandText}
        compact
      />
      <section className="content-section service-detail">
        <div className="service-main">
          <p className="lead">{service.intro}</p>
          {service.sections?.length > 0 && (
            <div className="subsection-grid">
              {service.sections.map((section) => (
                <article key={section.heading}>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </article>
              ))}
            </div>
          )}
          {service.slug === "/services/cms-development" && <CmsPlatformLinks />}
          <h2>{t.services.capabilities}</h2>
          <CapabilityExplorer service={service} />
        </div>
        <aside className="service-aside">
          <h2>{t.services.technologies}</h2>
          <div className="pill-list">
            {service.tech.map((item) => <span key={item}>{item}</span>)}
          </div>
          <h2>{t.services.why}</h2>
          <ul>{service.why.map((item) => <li key={item}>{item}</li>)}</ul>
        </aside>
      </section>
      <DemoProjects service={service} />
      <CTASection text={service.cta} />
    </>
  );
}
