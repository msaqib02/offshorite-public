import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import { ogLocales } from "../data/i18n";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
  buildBlogSchema,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildContactPageSchema,
  buildServiceSchema,
  buildWebPageSchema
} from "../data/seoConfig";

function setMetaAttr(selector, attr, value) {
  if (!value) return;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    const property = selector.match(/property="([^"]+)"/)?.[1];
    const name = selector.match(/name="([^"]+)"/)?.[1];
    if (property) element.setAttribute("property", property);
    if (name) element.setAttribute("name", name);
    document.head.appendChild(element);
  }
  element.setAttribute(attr, value);
}

function setLinkRel(rel, href) {
  if (!href) return;
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function setJsonLd(id, data) {
  const existing = document.getElementById(id);
  if (!data) {
    existing?.remove();
    return;
  }

  let script = existing;
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function buildStructuredData({ title, description, path, breadcrumbs, pageType, serviceTitle, blogPost }) {
  const schemas = [buildWebPageSchema({ title, description, path })];

  if (breadcrumbs?.length) {
    schemas.push(buildBreadcrumbSchema(breadcrumbs));
  }

  if (pageType === "service" && serviceTitle) {
    schemas.push(buildServiceSchema({ title: serviceTitle, description, path }));
  }

  if (pageType === "contact") {
    schemas.push(buildContactPageSchema({ title, description, path }));
  }

  if (pageType === "blog") {
    schemas.push(buildBlogSchema({ title, description, path }));
  }

  if (pageType === "blogPost" && blogPost) {
    schemas.push(buildBlogPostingSchema({ post: blogPost }));
  }

  return schemas.length === 1 ? schemas[0] : schemas;
}

export function useSeo({
  title,
  description,
  keywords,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  noIndex = false,
  breadcrumbs,
  pageType,
  serviceTitle,
  blogPost
}) {
  const { t, language } = useLanguage();
  const seo = t.seo;
  const resolvedImageAlt = imageAlt || seo.ogImageAlt;

  useEffect(() => {
    const pageTitle = title || seo.homeTitle;
    const pageDescription = description || seo.homeDescription;
    const pageKeywords = keywords || seo.homeKeywords;
    const canonicalUrl = absoluteUrl(path);
    const robotsValue = noIndex
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

    document.title = pageTitle;

    setMetaAttr('meta[name="description"]', "content", pageDescription);
    setMetaAttr('meta[name="keywords"]', "content", pageKeywords);
    setMetaAttr('meta[name="robots"]', "content", robotsValue);
    setMetaAttr('meta[name="author"]', "content", SITE_NAME);
    setMetaAttr('meta[name="googlebot"]', "content", robotsValue);

    setMetaAttr('meta[property="og:type"]', "content", "website");
    setMetaAttr('meta[property="og:site_name"]', "content", SITE_NAME);
    setMetaAttr('meta[property="og:locale"]', "content", ogLocales[language] || ogLocales.en);
    setMetaAttr('meta[property="og:title"]', "content", pageTitle);
    setMetaAttr('meta[property="og:description"]', "content", pageDescription);
    setMetaAttr('meta[property="og:url"]', "content", canonicalUrl);
    setMetaAttr('meta[property="og:image"]', "content", image);
    setMetaAttr('meta[property="og:image:alt"]', "content", resolvedImageAlt);
    setMetaAttr('meta[property="og:image:width"]', "content", "1200");
    setMetaAttr('meta[property="og:image:height"]', "content", "630");

    setMetaAttr('meta[name="twitter:card"]', "content", "summary_large_image");
    setMetaAttr('meta[name="twitter:title"]', "content", pageTitle);
    setMetaAttr('meta[name="twitter:description"]', "content", pageDescription);
    setMetaAttr('meta[name="twitter:image"]', "content", image);
    setMetaAttr('meta[name="twitter:image:alt"]', "content", resolvedImageAlt);

    setLinkRel("canonical", canonicalUrl);

    setJsonLd(
      "page-structured-data",
      buildStructuredData({
        title: pageTitle,
        description: pageDescription,
        path,
        breadcrumbs,
        pageType,
        serviceTitle,
        blogPost
      })
    );

    return () => setJsonLd("page-structured-data", null);
  }, [
    title,
    description,
    keywords,
    path,
    image,
    resolvedImageAlt,
    noIndex,
    pageType,
    serviceTitle,
    blogPost,
    language,
    seo.homeTitle,
    seo.homeDescription,
    seo.homeKeywords,
    breadcrumbs?.map((item) => `${item.path}:${item.name}`).join("|")
  ]);
}
