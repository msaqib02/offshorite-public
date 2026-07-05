import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const supportedLanguages = ["en", "es", "fr", "ar", "de", "pt", "hi", "zh", "ru", "ur"];
const requiredLocaleSections = ["nav", "cta", "common", "home", "blog", "about", "services", "contact", "seo", "cookie"];
const requiredBlogKeys = [
  "title",
  "intro",
  "latestTitle",
  "latestText",
  "categories",
  "allCategories",
  "readArticle",
  "published",
  "tags",
  "keywords",
  "backToBlog",
  "empty",
  "notFoundTitle",
  "notFoundText",
  "seoTitle",
  "seoDescription"
];

const failures = [];

function fail(message) {
  failures.push(message);
}

function readText(path) {
  return readFileSync(join(root, path), "utf8");
}

function readJson(path) {
  try {
    return JSON.parse(readText(path));
  } catch (error) {
    fail(`${path} is not valid JSON: ${error.message}`);
    return null;
  }
}

function walkFiles(dir, results = []) {
  for (const entry of readdirSync(join(root, dir))) {
    const relative = join(dir, entry);
    const stats = statSync(join(root, relative));
    if (stats.isDirectory()) {
      if (entry === "node_modules" || entry === "dist" || entry === ".git") continue;
      walkFiles(relative, results);
    } else {
      results.push(relative);
    }
  }
  return results;
}

function assertNoStaleMarkers() {
  const files = [
    ...walkFiles("src"),
    ...walkFiles("scripts"),
    "README.md",
    "COMPLIANCE.md",
    "index.html",
    "package.json",
    "netlify.toml",
    ".env.example"
  ].filter((file) => file !== "scripts/check-compliance.mjs");
  const forbidden = [
    { pattern: /\bTODO\b|\bFIXME\b|debugger/g, label: "debug/TODO marker" },
    { pattern: /Codex|ChatGPT/g, label: "AI assistant metadata" },
    { pattern: /https:\/\/blog\.offshorite\.com/g, label: "old external blog URL" },
    { pattern: /\/Users\/|\/var\/folders\/|\/private\//g, label: "local machine path" },
    { pattern: /G-[A-Z0-9]{8,}/g, label: "real Google Analytics measurement ID" }
  ];

  for (const file of files) {
    const text = readText(file);
    for (const { pattern, label } of forbidden) {
      if (pattern.test(text)) fail(`${file} contains ${label}`);
      pattern.lastIndex = 0;
    }
  }
}

function assertJsonData() {
  const appData = readJson("src/data/appData.json");
  const blogData = readJson("src/data/blog.json");
  if (!appData || !blogData) return;

  if (!Array.isArray(blogData.posts) || blogData.posts.length === 0) {
    fail("src/data/blog.json must contain at least one blog post.");
  }

  const seenBlogPaths = new Set();
  for (const post of blogData.posts || []) {
    for (const key of ["slug", "path", "title", "description", "date", "category", "tags", "keywords", "body"]) {
      if (!post[key]) fail(`Blog post ${post.slug || post.title || "unknown"} is missing ${key}.`);
    }
    if (post.path && !post.path.startsWith("/blog/")) fail(`Blog post ${post.slug} path must start with /blog/.`);
    if (post.path && seenBlogPaths.has(post.path)) fail(`Duplicate blog path: ${post.path}`);
    if (post.path) seenBlogPaths.add(post.path);
    if (!Array.isArray(post.body) || post.body.length === 0) fail(`Blog post ${post.slug} must have body blocks.`);
  }
}

function assertLocales() {
  for (const language of supportedLanguages) {
    const locale = readJson(`src/data/i18n/${language}.json`);
    const catalog = readJson(`src/data/i18n/catalog/${language}.json`);
    if (!locale || !catalog) continue;

    for (const section of requiredLocaleSections) {
      if (!locale[section]) fail(`${language}.json is missing ${section}.`);
    }

    for (const key of requiredBlogKeys) {
      if (!locale.blog?.[key]) fail(`${language}.json is missing blog.${key}.`);
    }

    if (!catalog.services || !catalog.cms || !catalog.capabilityDefaults) {
      fail(`${language} catalog is missing services, cms, or capabilityDefaults.`);
    }
  }
}

function assertSitemapSource() {
  const sitemapScript = readText("scripts/generate-sitemap.mjs");
  for (const source of ["siteMeta.json", "siteStructure.json", "appData.json", "blog.json"]) {
    if (!sitemapScript.includes(source)) fail(`Sitemap script must read ${source}.`);
  }
}

function assertAppRoutes() {
  const app = readText("src/App.jsx");
  for (const route of ['path="/blog"', 'path="/blog/:slug"']) {
    if (!app.includes(route)) fail(`App is missing route ${route}.`);
  }
}

function assertComplianceDocs() {
  const compliance = readText("COMPLIANCE.md");
  for (const phrase of ["SEO", "GEO", "Accessibility", "Content And Data", "Privacy And Safety", "Verification"]) {
    if (!compliance.includes(phrase)) fail(`COMPLIANCE.md is missing ${phrase}.`);
  }
}

function assertCrawlerAssets() {
  const index = readText("index.html");
  const siteMeta = readJson("src/data/siteMeta.json");
  const robots = readText("public/robots.txt");
  const llms = readText("public/llms.txt");
  if (!siteMeta) return;

  for (const token of [
    "%SITE_TITLE%",
    "%SITE_DESCRIPTION%",
    "%SITE_STRUCTURED_DATA%",
    "%SITE_FALLBACK_HTML%"
  ]) {
    if (!index.includes(token)) fail(`index.html must use template token ${token}.`);
  }

  const requiredFallbackPhrases = [
    siteMeta.fallback.links[0]?.label,
    siteMeta.fallback.links[1]?.label,
    siteMeta.fallback.links[2]?.label,
    siteMeta.fallback.links[4]?.label,
    siteMeta.fallback.email
  ].filter(Boolean);

  for (const phrase of requiredFallbackPhrases) {
    const fallbackText = JSON.stringify(siteMeta.fallback);
    if (!fallbackText.includes(phrase)) fail(`siteMeta fallback content is missing ${phrase}.`);
  }

  if (!robots.includes(`Sitemap: ${siteMeta.siteUrl}/sitemap.xml`)) {
    fail("robots.txt must point to the production sitemap.");
  }

  for (const phrase of [siteMeta.llms.title, "Core Services", "Technology Focus", "Preferred Summary"]) {
    if (!llms.includes(phrase)) fail(`public/llms.txt is missing ${phrase}.`);
  }
}

assertJsonData();
assertLocales();
assertSitemapSource();
assertAppRoutes();
assertComplianceDocs();
assertCrawlerAssets();
assertNoStaleMarkers();

if (failures.length) {
  console.error("Compliance checks failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Compliance checks passed.");
