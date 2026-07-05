import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const siteMeta = JSON.parse(readFileSync(join(root, "src/data/siteMeta.json"), "utf8"));
const siteUrl = siteMeta.siteUrl;
const siteStructure = JSON.parse(readFileSync(join(root, "src/data/siteStructure.json"), "utf8"));
const appData = JSON.parse(readFileSync(join(root, "src/data/appData.json"), "utf8"));
const blogData = JSON.parse(readFileSync(join(root, "src/data/blog.json"), "utf8"));

const staticPaths = ["/", "/about", "/services", "/contact", "/blog"];
const servicePaths = [
  ...siteStructure.servicePages.map((service) => service.slug),
  appData.mobileDevelopmentService.slug
];
const cmsPaths = appData.cmsPlatforms.map((platform) => platform.slug);
const blogPaths = blogData.posts.map((post) => post.path);

const paths = [...staticPaths, ...servicePaths, ...cmsPaths, ...blogPaths];
const lastmod = new Date().toISOString().slice(0, 10);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (path) => `  <url>
    <loc>${siteUrl}${path === "/" ? "/" : path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${path === "/" || path === "/blog" ? "weekly" : "monthly"}</changefreq>
    <priority>${path === "/" ? "1.0" : path === "/services" || path === "/contact" || path === "/blog" ? "0.9" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync(join(root, "public", "sitemap.xml"), xml, "utf8");
console.log(`Generated sitemap with ${paths.length} URLs.`);
