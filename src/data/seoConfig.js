import { blogPosts, cmsPlatforms, services } from "./content";
import siteMeta from "./siteMeta.json";

export const SITE_URL = siteMeta.siteUrl;
export const SITE_NAME = siteMeta.siteName;
export const SITE_LOCALE = siteMeta.locale;
export const DEFAULT_OG_IMAGE = `${SITE_URL}${siteMeta.ogImage}`;
export const DEFAULT_OG_IMAGE_ALT = siteMeta.ogImageAlt;
export const CONTACT_EMAIL = siteMeta.organization.email;
export const COMPANY_LOCATION = "Regina, Saskatchewan, Canada";

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/404" ? "/" : normalized}`;
}

export function getSitemapPaths() {
  return [
    "/",
    "/about",
    "/services",
    "/contact",
    "/blog",
    ...services.map((service) => service.slug),
    ...cmsPlatforms.map((platform) => platform.slug),
    ...blogPosts.map((post) => post.path)
  ];
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/offshorite-logo.webp`,
    image: DEFAULT_OG_IMAGE,
    email: CONTACT_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      email: CONTACT_EMAIL,
      contactType: "customer support",
      areaServed: ["CA", "US", "Worldwide"],
      availableLanguage: ["English"]
    },
    description: siteMeta.organization.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteMeta.organization.address.locality,
      addressRegion: siteMeta.organization.address.region,
      addressCountry: siteMeta.organization.address.country
    },
    areaServed: siteMeta.organization.areaServed,
    knowsAbout: siteMeta.organization.knowsAbout,
    serviceType: siteMeta.organization.serviceType
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: siteMeta.language
  };
}

export function buildWebPageSchema({ title, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-CA"
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function buildServiceSchema({ title, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    description,
    url: absoluteUrl(path),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: ["Canada", "United States", "Worldwide"],
    serviceType: title
  };
}

export function buildContactPageSchema({ title, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: title,
    description,
    url: absoluteUrl(path),
    mainEntity: { "@id": `${SITE_URL}/#organization` }
  };
}

export function buildBlogSchema({ title, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: title,
    description,
    url: absoluteUrl(path),
    publisher: { "@id": `${SITE_URL}/#organization` }
  };
}

export function buildBlogPostingSchema({ post }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: absoluteUrl(post.path),
    datePublished: post.date,
    dateModified: post.updated || post.date,
    keywords: post.keywords,
    articleSection: post.category,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: absoluteUrl(post.path),
    image: DEFAULT_OG_IMAGE
  };
}
