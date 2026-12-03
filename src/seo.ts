import { clinic, publications as t } from "./data/clinic";
import { posts, type Post } from "./data/posts";

// SEO por página: título, descrição, canonical, compartilhamento (og/twitter) e dados estruturados.
// É usado no build (scripts/prerender.mjs gera o HTML de cada página) e no navegador
// (App.tsx atualiza o <head> ao trocar de página).

export const SITE_URL = "https://www.giselamottin.com.br";
const SITE = "Gisela Mottin";

export const HOME_TITLE = "Gisela Mottin | Psicóloga e Psicanalista em Porto Alegre";
const HOME_DESCRIPTION =
  "Gisela Mottin, psicóloga e psicanalista em Porto Alegre (CRP 07/22083). Psicoterapia e avaliação neuropsicológica, presencial e online.";

type SeoImage = { url: string; width?: number; height?: number; alt: string };

const DEFAULT_IMAGE: SeoImage = {
  url: `${SITE_URL}/img/gisela-mesa.jpg`,
  width: 960,
  height: 1280,
  alt: "Gisela Mottin em seu consultório, escrevendo em um caderno",
};

export type Route =
  | { kind: "home" }
  | { kind: "list" }
  | { kind: "post"; post: Post }
  | { kind: "notfound" };

export type Seo = {
  title: string;
  description: string;
  canonical: string | null;
  type: "website" | "article";
  image: SeoImage;
  robots: string | null;
  published: string | null;
  jsonLd: object[];
};

export function resolveRoute(path: string): Route {
  if (path === "/") return { kind: "home" };
  if (path === "/publicacoes") return { kind: "list" };
  if (path.startsWith("/publicacoes/")) {
    let slug = path.slice("/publicacoes/".length);
    try {
      slug = decodeURIComponent(slug);
    } catch {
      return { kind: "notfound" };
    }
    const post = posts.find((p) => p.slug === slug);
    if (post) return { kind: "post", post };
  }
  return { kind: "notfound" };
}

function absolute(src: string) {
  return src.startsWith("http") ? src : `${SITE_URL}${src}`;
}

function breadcrumb(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function getSeo(path: string): Seo {
  const route = resolveRoute(path);
  const base = { type: "website" as const, image: DEFAULT_IMAGE, robots: null, published: null };

  if (route.kind === "list") {
    const canonical = `${SITE_URL}/publicacoes`;
    return {
      ...base,
      title: `Publicações: saúde emocional e psicanálise | ${SITE}`,
      description: t.intro,
      canonical,
      jsonLd: [
        breadcrumb([
          { name: "Início", url: `${SITE_URL}/` },
          { name: t.eyebrow, url: canonical },
        ]),
      ],
    };
  }

  if (route.kind === "post") {
    const { post } = route;
    const canonical = `${SITE_URL}/publicacoes/${post.slug}`;
    const image: SeoImage = post.cover
      ? { url: absolute(post.cover), alt: post.coverAlt ?? post.title }
      : post.figure
        ? { url: absolute(post.figure.src), alt: post.figure.alt }
        : DEFAULT_IMAGE;
    return {
      title: `${post.title} | ${SITE}`,
      description: post.excerpt,
      canonical,
      type: "article",
      image,
      robots: null,
      published: post.date,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          inLanguage: "pt-BR",
          mainEntityOfPage: canonical,
          image: [image.url],
          author: { "@id": `${SITE_URL}/#gisela` },
          publisher: { "@id": `${SITE_URL}/#clinica` },
        },
        breadcrumb([
          { name: "Início", url: `${SITE_URL}/` },
          { name: t.eyebrow, url: `${SITE_URL}/publicacoes` },
          { name: post.title, url: canonical },
        ]),
      ],
    };
  }

  if (route.kind === "notfound") {
    return {
      ...base,
      title: `${t.notFoundTitle} | ${SITE}`,
      description: t.notFoundText,
      canonical: null,
      robots: "noindex",
      jsonLd: [],
    };
  }

  return {
    ...base,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonical: `${SITE_URL}/`,
    jsonLd: [],
  };
}

const escAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Todas as tags levam data-seo para o navegador poder trocá-las ao mudar de página.
export function renderHeadTags(seo: Seo): string {
  const meta = (attr: "name" | "property", key: string, value: string | number) =>
    `<meta ${attr}="${key}" content="${escAttr(String(value))}" data-seo />`;

  const lines = [
    `<title data-seo>${escText(seo.title)}</title>`,
    meta("name", "description", seo.description),
  ];
  if (seo.robots) lines.push(meta("name", "robots", seo.robots));
  if (seo.canonical) lines.push(`<link rel="canonical" href="${escAttr(seo.canonical)}" data-seo />`);

  lines.push(
    meta("property", "og:type", seo.type),
    meta("property", "og:site_name", clinic.name),
    meta("property", "og:locale", "pt_BR"),
    meta("property", "og:title", seo.title),
    meta("property", "og:description", seo.description),
  );
  if (seo.canonical) lines.push(meta("property", "og:url", seo.canonical));
  lines.push(meta("property", "og:image", seo.image.url));
  if (seo.image.width) lines.push(meta("property", "og:image:width", seo.image.width));
  if (seo.image.height) lines.push(meta("property", "og:image:height", seo.image.height));
  lines.push(meta("property", "og:image:alt", seo.image.alt));
  if (seo.published) lines.push(meta("property", "article:published_time", seo.published));

  lines.push(
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", seo.title),
    meta("name", "twitter:description", seo.description),
    meta("name", "twitter:image", seo.image.url),
    meta("name", "twitter:image:alt", seo.image.alt),
  );

  for (const ld of seo.jsonLd) {
    lines.push(
      `<script type="application/ld+json" data-seo>${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`,
    );
  }
  return lines.join("\n    ");
}

export function applySeo(seo: Seo) {
  document.head.querySelectorAll("[data-seo]").forEach((n) => n.remove());
  document.head.insertAdjacentHTML("beforeend", renderHeadTags(seo));
}
