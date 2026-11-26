// Maps repository paths to website URLs. Shared by pages and by the Markdown link rewriter,
// so a link that works on GitHub also works on the site.

/**
 * Website path for a repository-relative Markdown path, or null if it has no page.
 * @param {string} rel
 * @returns {string | null}
 */
export function repoPathToRoute(rel) {
  if (rel === "README.md") return "/";
  if (rel === "TIMELINE.md" || rel === "timeline") return "/timeline/";
  if (rel === "SOURCES.md") return "/sources/";
  if (rel === "AGENTS.md") return "/about/";
  let m = /^timeline\/([^/]+)\.md$/.exec(rel);
  if (m) return `/timeline/${m[1]}/`;
  if (rel === "corpus" || rel === "corpus/README.md") return "/read/";
  m = /^corpus\/(.+?)(?:\/README)?(?:\.md)?$/.exec(rel);
  if (m) return `/read/${m[1]}/`;
  return null;
}

/**
 * Corpus entry id ("03-literature/01-kavitrayam", "03-literature/README") to its route.
 * @param {string} id
 * @returns {string}
 */
export function corpusIdToRoute(id) {
  const route = repoPathToRoute(`corpus/${id}.md`);
  if (!route) throw new Error(`No route for corpus entry ${id}`);
  return route;
}

/**
 * Prefix a site route ("/timeline/") with the configured base ("/" or "/telugu-timeline/").
 * @param {string} base
 * @param {string} route
 * @returns {string}
 */
export function withBase(base, route) {
  return (base || "/").replace(/\/$/, "") + route;
}
