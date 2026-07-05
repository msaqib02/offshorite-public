import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import siteMeta from "./src/data/siteMeta.json";

function absoluteAssetUrl(path) {
  return `${siteMeta.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildStructuredData() {
  const organization = siteMeta.organization;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": organization.type,
        "@id": `${siteMeta.siteUrl}/#organization`,
        name: organization.name,
        url: `${siteMeta.siteUrl}/`,
        logo: absoluteAssetUrl("/offshorite-logo.webp"),
        image: absoluteAssetUrl(siteMeta.ogImage),
        email: organization.email,
        contactPoint: {
          "@type": "ContactPoint",
          email: organization.email,
          contactType: organization.contactPoint.contactType,
          areaServed: organization.contactPoint.areaServed,
          availableLanguage: organization.contactPoint.availableLanguage
        },
        description: organization.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: organization.address.locality,
          addressRegion: organization.address.region,
          addressCountry: organization.address.country
        },
        areaServed: organization.areaServed,
        knowsAbout: organization.knowsAbout
      },
      {
        "@type": "WebSite",
        "@id": `${siteMeta.siteUrl}/#website`,
        name: siteMeta.siteName,
        url: `${siteMeta.siteUrl}/`,
        publisher: { "@id": `${siteMeta.siteUrl}/#organization` },
        inLanguage: siteMeta.language
      }
    ]
  };
}

function buildFallbackHtml() {
  const fallback = siteMeta.fallback;
  const paragraphs = fallback.paragraphs.map((paragraph) => `          <p>${escapeHtml(paragraph)}</p>`).join("\n");
  const links = fallback.links
    .map((link) => `            <a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`)
    .join("\n");
  const addressLines = fallback.addressLines.map((line) => `            ${escapeHtml(line)}<br />`).join("\n");

  return `
      <main>
        <section>
          <p>${escapeHtml(fallback.eyebrow)}</p>
          <h1>${escapeHtml(fallback.heading)}</h1>
${paragraphs}
          <nav aria-label="${escapeHtml(fallback.navAriaLabel)}">
${links}
          </nav>
          <address>
${addressLines}
            <a href="mailto:${escapeHtml(fallback.email)}">${escapeHtml(fallback.email)}</a>
          </address>
        </section>
      </main>
    `;
}

function siteMetaPlugin() {
  const replacements = {
    "%SITE_LANGUAGE%": siteMeta.language,
    "%SITE_DESCRIPTION%": siteMeta.description,
    "%SITE_KEYWORDS%": siteMeta.keywords,
    "%SITE_NAME%": siteMeta.siteName,
    "%SITE_URL%": siteMeta.siteUrl,
    "%SITE_LOCALE%": siteMeta.locale,
    "%SITE_TITLE%": siteMeta.title,
    "%SITE_OG_IMAGE%": absoluteAssetUrl(siteMeta.ogImage),
    "%SITE_OG_IMAGE_ALT%": siteMeta.ogImageAlt,
    "%SITE_THEME_COLOR%": siteMeta.themeColor,
    "%SITE_STRUCTURED_DATA%": JSON.stringify(buildStructuredData()),
    "%SITE_FALLBACK_HTML%": buildFallbackHtml()
  };

  return {
    name: "offshorite-site-meta",
    transformIndexHtml(html) {
      return Object.entries(replacements).reduce(
        (result, [token, value]) => result.replaceAll(token, value),
        html
      );
    }
  };
}

export default defineConfig({
  plugins: [siteMetaPlugin(), react()]
});
