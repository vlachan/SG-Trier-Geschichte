/**
 * Stellt root-relative Markdown-Links (`/geschichte/…`, `/quellen`, …)
 * auf den Astro-`base`-Pfad um (Unterverzeichnis-Deploy).
 */
import { visit } from "unist-util-visit";

/** @param {{ base?: string }} [options] */
function prefix(base, path) {
  let b = base ?? "/";
  if (!b.endsWith("/")) b += "/";
  if (!path.startsWith("/")) return path;
  let rest = path.slice(1);
  const bRoot = b.replace(/\/+$/, "");
  if (bRoot.endsWith("/geschichte") && rest.startsWith("geschichte/")) {
    rest = rest.slice("geschichte/".length);
  }
  return b + rest;
}

export function remarkInternalLinksBase(options = {}) {
  const base = options.base ?? "/";
  return (tree) => {
    visit(tree, "link", (node) => {
      const u = node.url;
      if (!u || typeof u !== "string") return;
      if (u.startsWith("http:") || u.startsWith("https:") || u.startsWith("mailto:") || u.startsWith("#")) return;
      if (!u.startsWith("/")) return;
      node.url = prefix(base, u);
    });
    visit(tree, "image", (node) => {
      const u = node.url;
      if (!u || typeof u !== "string") return;
      if (u.startsWith("http:") || u.startsWith("https:")) return;
      if (!u.startsWith("/")) return;
      node.url = prefix(base, u);
    });
  };
}
