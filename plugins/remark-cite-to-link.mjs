/**
 * Ersetzt `<Cite n={N} />` in MDX durch Markdown-Links — ohne Imports,
 * damit Keystatic die Dateien parsen kann und der Build weiterhin funktioniert.
 */
import { visit } from "unist-util-visit";

function readN(attr) {
  if (!attr || attr.name !== "n") return null;
  const v = attr.value;
  if (v == null) return null;
  if (typeof v === "string" || typeof v === "number") {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  if (v.type === "mdxJsxAttributeValueExpression" && typeof v.value === "string") {
    const n = Number(v.value.trim());
    return Number.isFinite(n) ? n : null;
  }
  const estree = v.data?.estree?.body?.[0];
  const expr = estree?.type === "ExpressionStatement" ? estree.expression : null;
  if (expr?.type === "Literal" && typeof expr.value === "number") return expr.value;
  if (expr?.type === "Literal" && typeof expr.value === "string") {
    const n = Number(expr.value);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

function citeAttrsToN(attributes) {
  if (!Array.isArray(attributes)) return null;
  for (const a of attributes) {
    const n = readN(a);
    if (n != null) return n;
  }
  return null;
}

function linkNode(n, basePath) {
  let b = basePath || "/";
  if (!b.endsWith("/")) b += "/";
  return {
    type: "link",
    url: `${b}quellen#ref-${n}`,
    title: null,
    children: [{ type: "text", value: String(n) }],
  };
}

/** @param {{ base?: string }} [options] */
export function remarkCiteToLink(options = {}) {
  const base = options.base ?? "/";
  return (tree) => {
    visit(tree, (node, index, parent) => {
      if (!parent || typeof index !== "number") return;
      if (node.type !== "mdxJsxTextElement" && node.type !== "mdxJsxFlowElement") return;
      if (node.name !== "Cite") return;
      const n = citeAttrsToN(node.attributes);
      if (n == null) return;
      parent.children.splice(index, 1, linkNode(n, base));
    });
  };
}
