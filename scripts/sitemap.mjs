// Writes sitemap.xml from the pages the build prerendered, so it always lists exactly the
// pages that exist. Run after `vite build`.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { join, sep } from "node:path";

const site = "https://zenkai-launcher.netlify.app";
const out = ".output/public";

// The date a page's source last changed in git, so crawlers only recrawl pages that did.
// Left out when the source file isn't found or git has no history for it.
const lastmod = (path) => {
  const route = path === "/" ? "index" : path.slice(1, -1);
  const file = ["tsx", "mdx"]
    .flatMap((ext) => [`src/routes/${route}.${ext}`, `src/routes/${route}/index.${ext}`])
    .find((f) => existsSync(f));
  if (!file) return "";
  try {
    const date = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { encoding: "utf8" }).trim();
    return date ? `<lastmod>${date}</lastmod>` : "";
  } catch {
    return "";
  }
};

// Every page is a folder with an index.html; Netlify serves it with a trailing slash.
// readdirSync gives Windows paths with backslashes, so normalise them first.
const paths = readdirSync(out, { recursive: true })
  .map((file) => file.split(sep).join("/"))
  .filter((file) => file === "index.html" || file.endsWith("/index.html"))
  .map((file) => `/${file.slice(0, -"index.html".length)}`)
  .sort();

// Hints for crawlers: the home page matters most, then the docs landing and features.
const priority = (path) =>
  path === "/" ? "1.0" : ["/features/", "/docs/", "/docs/installation/", "/roadmap/", "/switching/", "/faq/"].includes(path) ? "0.8" : "0.6";

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map((path) => `  <url><loc>${site}${path}</loc>${lastmod(path)}<priority>${priority(path)}</priority></url>`)
  .join("\n")}
</urlset>
`;
writeFileSync(join(out, "sitemap.xml"), xml);
console.log(`sitemap.xml: ${paths.length} pages`);
