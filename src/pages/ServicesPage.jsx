import servicesImage from "../assets/offshorite-services.webp";
import { PageHeader } from "../components/common/PageHeader";
import { SectionHeader } from "../components/common/SectionHeader";
import { VisualBand } from "../components/common/VisualBand";
import { CmsPlatformLinks } from "../components/services/CmsPlatformLinks";
import { ServiceGrid } from "../components/services/ServiceGrid";
import siteMeta from "../data/siteMeta.json";
import { useLanguage } from "../context/LanguageContext";
import { useSeo } from "../hooks/useSeo";

export function ServicesPage() {
  const { t, services } = useLanguage();
  const breadcrumbs = [
    { name: t.common.home, path: "/" },
    { name: t.common.services, path: "/services" }
  ];

  useSeo({
    title: t.seo.servicesTitle,
    description: t.seo.servicesDescription,
    path: "/services",
    breadcrumbs
  });

  return (
    <>
      <PageHeader title={t.services.title} text={t.services.tagline} image={servicesImage} breadcrumbs={breadcrumbs} />
      <SectionHeader title={t.services.all} text={t.services.overview} />
      <VisualBand
        image={servicesImage}
        imageAlt={siteMeta.imageAlt.servicesVisualBand}
        eyebrow={t.services.visualBandEyebrow}
        title={t.services.visualBandTitle}
        text={t.services.visualBandText}
      />
      <CmsPlatformLinks />
      <ServiceGrid services={services} detailed />
    </>
  );
}
