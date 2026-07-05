import { Link } from "react-router-dom";
import heroImage from "../assets/offshorite-hero.webp";
import servicesImage from "../assets/offshorite-services.webp";
import { CTASection } from "../components/common/CTASection";
import { SectionHeader } from "../components/common/SectionHeader";
import { VisualBand } from "../components/common/VisualBand";
import { DeliveryGraph } from "../components/home/DeliveryGraph";
import { RecentProjects } from "../components/home/RecentProjects";
import { ServiceCategoryShowcase } from "../components/home/ServiceCategoryShowcase";
import { TechToolMarquee } from "../components/home/TechToolMarquee";
import { Testimonials } from "../components/home/Testimonials";
import { ServiceGrid } from "../components/services/ServiceGrid";
import { featuredServiceSlugs } from "../data/content";
import siteMeta from "../data/siteMeta.json";
import { useLanguage } from "../context/LanguageContext";
import { useSeo } from "../hooks/useSeo";

export function HomePage() {
  const { t, services } = useLanguage();
  const featured = featuredServiceSlugs.map((slug) => services.find((service) => service.slug === slug)).filter(Boolean);

  useSeo({
    title: t.seo.homeTitle,
    description: t.seo.homeDescription,
    keywords: t.seo.homeKeywords,
    path: "/"
  });

  return (
    <>
      <section
        className="page-header page-header-image hero-home"
        style={{ "--page-header-image": `url(${heroImage})` }}
      >
        <div className="banner-mesh" aria-hidden="true"></div>
        <div className="banner-gloss banner-shimmer" aria-hidden="true"></div>
        <div className="banner-content">
          <p className="eyebrow">{t.home.eyebrow}</p>
          <h1>{t.home.title}</h1>
          <p>{t.home.subtitle}</p>
          <div className="hero-actions">
            <Link className="button" to="/contact">{t.cta.primary}</Link>
            <Link className="button button-ghost" to="/services">{t.cta.secondary}</Link>
          </div>
        </div>
      </section>

      <section className="stats-band">
        {t.home.proof.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>
      <TechToolMarquee />

      <SectionHeader title={t.home.servicesTitle} text={t.home.servicesText} />
      <ServiceCategoryShowcase />
      <ServiceGrid services={featured} />
      <VisualBand
        image={servicesImage}
        imageAlt={siteMeta.imageAlt.homeVisualBand}
        eyebrow={t.home.visualBandEyebrow}
        title={t.home.visualBandTitle}
        text={t.home.visualBandText}
      />
      <DeliveryGraph />
      <RecentProjects />

      <section className="split-section">
        <div>
          <p className="eyebrow">{t.home.operatingEyebrow}</p>
          <h2>{t.home.whyTitle}</h2>
          <p>{t.home.operatingLead}</p>
        </div>
        <div className="check-grid">
          {t.home.whyItems.map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <Testimonials />
      <CTASection text={t.home.bottomCta} />
    </>
  );
}
