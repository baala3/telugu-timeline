import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export default defineConfig({
  // Set SITE_BASE=/repo-name/ when deploying under a subpath, such as GitHub Pages.
  base: process.env.SITE_BASE ?? "/",
  trailingSlash: "always",
  vite: {
    // Page code is bundled, so it cannot locate the repository from its own URL; hand it over here.
    define: { __REPO_ROOT__: JSON.stringify(repoRoot) },
  },
});
