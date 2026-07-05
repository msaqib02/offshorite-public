import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const siteMeta = JSON.parse(readFileSync(join(root, "src/data/siteMeta.json"), "utf8"));

const robots = `User-agent: *
Allow: /

Sitemap: ${siteMeta.siteUrl}/sitemap.xml
Host: ${siteMeta.siteUrl}
`;

const llmsSections = siteMeta.llms.sections
  .map((section) => {
    const items = section.items.map((item) => `- ${item}`).join("\n");
    return `## ${section.heading}\n\n${items}`;
  })
  .join("\n\n");

const llms = `# ${siteMeta.llms.title}

${siteMeta.llms.summary}

${llmsSections}

## Technology Focus

${siteMeta.llms.technologyFocus}

## Preferred Summary

${siteMeta.llms.preferredSummary}
`;

writeFileSync(join(root, "public", "robots.txt"), robots, "utf8");
writeFileSync(join(root, "public", "llms.txt"), llms, "utf8");

console.log("Generated crawler assets from siteMeta.json.");
