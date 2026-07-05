import appData from "./appData.json";
import blogData from "./blog.json";
import siteStructure from "./siteStructure.json";
import { formatString, getCopy } from "./i18n";
import { getCatalog } from "./i18n/catalog/index.js";

export const CONTACT_EMAIL = appData.global.contactEmail;
export const COMPANY_LOCATION = appData.global.companyLocation;
export const GOOGLE_MAPS_URL = appData.global.googleMapsUrl;

export const languages = appData.languages;

export { formatString, getCatalog, getCopy };

function enhanceService(service) {
  const enhancement = appData.serviceEnhancements[service.slug];
  return enhancement ? { ...service, ...enhancement } : service;
}

export const services = [
  ...siteStructure.servicePages.map(enhanceService),
  appData.mobileDevelopmentService
];

export const cmsPlatforms = appData.cmsPlatforms;

export function getServices(language = "en") {
  const catalog = getCatalog(language);
  return services.map((service) => {
    const translated = catalog.services[service.slug];
    if (!translated) return service;
    return { ...service, ...translated, tech: service.tech };
  });
}

export function getCmsPlatforms(language = "en") {
  const catalog = getCatalog(language);
  return cmsPlatforms.map((platform) => {
    const translated = catalog.cms[platform.slug];
    if (!translated) return platform;
    return { ...platform, ...translated };
  });
}

export const featuredServiceSlugs = appData.featuredServiceSlugs;
export const serviceCategories = appData.serviceCategories;
export const deliveryMetricValues = appData.deliveryMetricValues;
export const deliveryMetrics = appData.deliveryMetrics;
export const technologyLogos = appData.technologyLogos;
export const toolLogos = appData.toolLogos;
export const clientLogos = appData.clientLogos;
export const testimonials = appData.testimonials;
export const recentProjects = appData.recentProjects;
export const seoDefaults = appData.seoDefaults;
export const blogCategories = blogData.categories;
export const blogCoreKeywords = blogData.coreKeywords;
export const blogPosts = blogData.posts;

export function getDemoProjects(service, language = "en") {
  const catalog = getCatalog(language);
  const localized = catalog.services[service.slug];
  const navLabel = localized?.navLabel || service.navLabel;
  const items = catalog.demoProjects[service.slug];
  if (items) return items;
  return catalog.demoFallback.map((item) => `${navLabel} — ${item}`);
}

export function getCapabilityContent(service, capability, language = "en") {
  const catalog = getCatalog(language);
  const lower = `${service.title} ${capability}`.toLowerCase();
  const defaults = catalog.capabilityDefaults;

  if (service.slug === "/services/custom-web-development") return defaults["/services/custom-web-development"];
  if (service.slug === "/services/mobile-app-development") return defaults["/services/mobile-app-development"];
  if (service.slug === "/services/cms-development") return defaults["/services/cms-development"];
  if (service.slug === "/services/ai-driven-solutions" || lower.includes("ai") || lower.includes("gpt")) {
    return defaults["/services/ai-driven-solutions"];
  }
  if (service.slug === "/services/cloud-services" || lower.includes("cloud") || lower.includes("azure") || lower.includes("aws")) {
    return defaults["/services/cloud-services"];
  }
  if (service.slug === "/services/qa-services" || lower.includes("testing") || lower.includes("qa")) {
    return defaults["/services/qa-services"];
  }
  if (service.slug === "/services/api-development-integration" || lower.includes("api") || lower.includes("integration")) {
    return defaults["/services/api-development-integration"];
  }
  return defaults.default;
}
