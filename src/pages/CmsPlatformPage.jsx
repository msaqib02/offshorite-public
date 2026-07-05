import { Link, useParams } from "react-router-dom";
import servicesImage from "../assets/offshorite-services.webp";
import { CTASection } from "../components/common/CTASection";
import { PageHeader } from "../components/common/PageHeader";
import { VisualBand } from "../components/common/VisualBand";
import { formatString } from "../data/content";
import siteMeta from "../data/siteMeta.json";
import { useLanguage } from "../context/LanguageContext";
import { useSeo } from "../hooks/useSeo";
import { NotFoundPage } from "./NotFoundPage";

export function CmsPlatformPage() {
  const { t, cmsPlatforms } = useLanguage();
  const { platformSlug } = useParams();
  const platform = cmsPlatforms.find((item) => item.slug === `/services/cms-development/${platformSlug}`);

  const breadcrumbs = platform
    ? [
        { name: t.common.home, path: "/" },
        { name: t.common.services, path: "/services" },
        { name: t.common.cmsDevelopment, path: "/services/cms-development" },
        { name: platform.navLabel, path: platform.slug }
      ]
    : [];

  useSeo({
    title: platform ? formatString(t.seo.cmsPlatformTitle, { platform: platform.title }) : t.seo.notFoundTitle,
    description: platform
      ? `${platform.summary} ${t.seo.cmsPlatformDescriptionSuffix}`
      : t.seo.cmsNotFoundDescription,
    path: platform?.slug || "/404",
    noIndex: !platform,
    pageType: platform ? "service" : undefined,
    serviceTitle: platform?.title,
    breadcrumbs: platform ? breadcrumbs : undefined
  });

  if (!platform) return <NotFoundPage />;

  return (
    <>
      <PageHeader title={platform.title} text={platform.summary} image={servicesImage} breadcrumbs={breadcrumbs} />
      <VisualBand
        image={servicesImage}
        imageAlt={`${platform.title} ${siteMeta.imageAlt.cmsPlatformVisualBandSuffix}`}
        eyebrow={t.cmsPlatform.visualBandEyebrow}
        title={t.cmsPlatform.visualBandTitle}
        text={platform.content}
        compact
      />
      <section className="content-section two-column">
        <div>
          <p className="lead">{platform.content}</p>
          <p>{t.cmsPlatform.leadExtra}</p>
        </div>
        <div className="accent-panel">
          <p className="eyebrow">{t.cmsPlatform.migrationFocus}</p>
          <h2>{t.cmsPlatform.whatGetsCovered}</h2>
          <div className="pill-list">
            {t.cmsPlatform.coverageItems.map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
      </section>
      <section className="demo-projects reveal-on-scroll">
        <div className="section-header compact">
          <h2>{t.cmsPlatform.relatedTitle}</h2>
          <p>{t.cmsPlatform.relatedText}</p>
        </div>
        <Link className="button" to="/services/cms-development">{t.cmsPlatform.viewCmsDev}</Link>
      </section>
      <CTASection text={formatString(t.cmsPlatform.ctaPrefix, { platform: platform.navLabel })} />
    </>
  );
}
