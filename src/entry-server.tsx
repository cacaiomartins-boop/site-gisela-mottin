import { renderToString } from "react-dom/server";
import App from "./App";
import { setServerLocation } from "./router";
import { getSeo, renderHeadTags } from "./seo";
import { posts } from "./data/posts";

// Usado só no build (scripts/prerender.mjs): gera o HTML de cada página.
export function render(path: string) {
  setServerLocation(path);
  return { html: renderToString(<App />), head: renderHeadTags(getSeo(path)) };
}

export const postSlugs = posts.map((p) => ({ slug: p.slug, date: p.date }));
