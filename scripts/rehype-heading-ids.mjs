// Gives every h2-h4 in an MDX page an id made from its text, so docs sections can be linked
// to (/docs/cli#dmenu-mode). Headings that already have an id keep it; repeats get -1, -2...
const text = (node) =>
  node.type === "text" || node.type === "inlineCode"
    ? node.value
    : (node.children ?? []).map(text).join("");

const slug = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s+/g, "-");

export default function rehypeHeadingIds() {
  return (tree) => {
    const seen = new Map();
    const visit = (node) => {
      if (node.type === "element" && /^h[2-4]$/.test(node.tagName)) {
        node.properties ??= {};
        if (!node.properties.id) {
          const base = slug(text(node)) || "section";
          const count = seen.get(base) ?? 0;
          seen.set(base, count + 1);
          node.properties.id = count ? `${base}-${count}` : base;
        }
      }
      (node.children ?? []).forEach(visit);
    };
    visit(tree);
  };
}
