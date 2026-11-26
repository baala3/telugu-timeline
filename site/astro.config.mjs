import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import { rehypeRepoLinks } from "./src/lib/rehype-repo-links.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// Set SITE_BASE=/repo-name/ when deploying under a subpath, such as GitHub Pages.
const base = process.env.SITE_BASE ?? "/";

export default defineConfig({
  base,
  trailingSlash: "always",
  markdown: {
    processor: unified({
      rehypePlugins: [[rehypeRepoLinks, { root: repoRoot, base }]],
    }),
  },
  vite: {
    // Page code is bundled, so it cannot locate the repository from its own URL; hand it over here.
    define: { __REPO_ROOT__: JSON.stringify(repoRoot) },
  },
});
