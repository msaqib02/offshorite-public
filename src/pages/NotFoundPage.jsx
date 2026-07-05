import { PageHeader } from "../components/common/PageHeader";
import { useLanguage } from "../context/LanguageContext";
import { useSeo } from "../hooks/useSeo";

export function NotFoundPage() {
  const { t } = useLanguage();

  useSeo({
    title: t.seo.notFoundTitle,
    description: t.seo.notFoundDescription,
    path: "/404",
    noIndex: true
  });

  return <PageHeader title={t.common.notFoundTitle} text={t.common.notFoundText} />;
}
