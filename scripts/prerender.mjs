// Roda no final do `npm run build`.
// Gera o HTML completo de cada página (para o Google e as IAs lerem sem executar JavaScript),
// a página 404 e o sitemap.xml. O visual do site não muda: o React "assume" a página depois.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE_URL = "https://www.giselamottin.com.br";

const { render, postSlugs } = await import(
  pathToFileURL(join(root, "node_modules", ".ssr", "entry-server.js")).href
);

const template = readFileSync(join(dist, "index.html"), "utf8");
const SEO_BLOCK = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
const ROOT_TAG = '<div id="root"></div>';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT_TAG)) {
  throw new Error("index.html precisa ter o bloco <!-- seo:start --> ... <!-- seo:end --> e o <div id=\"root\"></div>");
}

function build(path) {
  const { html, head } = render(path);
  return template
    .replace(SEO_BLOCK, () => `<!-- seo -->\n    ${head}`)
    .replace(ROOT_TAG, () => `<div id="root">${html}</div>`);
}

function write(file, content) {
  const full = join(dist, file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
  console.log("  gerado:", file);
}

console.log("Gerando páginas...");
write("index.html", build("/"));
write("publicacoes.html", build("/publicacoes"));
for (const { slug } of postSlugs) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`slug inválido: "${slug}" (use minúsculas, números e hífens)`);
  write(`publicacoes/${slug}.html`, build(`/publicacoes/${slug}`));
}
write("404.html", build("/404"));

const urls = [
  { loc: `${SITE_URL}/` },
  { loc: `${SITE_URL}/publicacoes` },
  ...postSlugs.map((p) => ({ loc: `${SITE_URL}/publicacoes/${p.slug}`, lastmod: p.date })),
];
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map((u) => `  <url>\n    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ""}\n  </url>`)
    .join("\n") +
  `\n</urlset>\n`;
write("sitemap.xml", sitemap);
