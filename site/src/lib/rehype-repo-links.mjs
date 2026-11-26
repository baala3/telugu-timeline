// Rehype plugin: rewrites relative links in corpus Markdown (written for GitHub)
// into website routes, keeping #anchors. Fails the build on links the site cannot serve,
// so a broken link cannot ship silently. Also turns inline reliability tags into chips.

import path from "node:path";
import { repoPathToRoute, withBase } from "./routes.mjs";

const TAGS = new Set(["scholarly", "traditional", "disputed", "folk"]);

export function rehypeRepoLinks({ root, base = "/" }) {
  return (tree, file) => {
    const abs = file.path ?? file.history?.[0];
    if (!abs) return;
    const fromRel = path.relative(root, abs).split(path.sep).join("/");
    visit(tree, (node) => {
      if (node.type !== "element") return;
      // Inline `disputed`-style reliability tags render as the same chips the timeline uses.
      if (node.tagName === "code" && node.children?.length === 1 && TAGS.has(node.children[0].value)) {
        node.tagName = "span";
        node.properties = { className: ["chip", node.children[0].value] };
        return;
      }
      if (node.tagName !== "a") return;
      const href = node.properties?.href;
      if (typeof href !== "string" || /^(https?:|mailto:|#)/.test(href)) return;
      const [p, anchor] = href.split("#");
      const target = path.posix.normalize(path.posix.join(path.posix.dirname(fromRel), decodeURIComponent(p))).replace(/\/$/, "");
      const route = repoPathToRoute(target);
      if (!route) throw new Error(`${fromRel}: link to ${href} has no page on the website`);
      node.properties.href = withBase(base, route) + (anchor ? `#${anchor}` : "");
    });
  };
}

function visit(node, fn) {
  fn(node);
  for (const child of node.children ?? []) visit(child, fn);
}
