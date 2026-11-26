import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

// The corpus is read in place from the repository; the website never copies it.
// Entry ids keep the file path ("03-literature/01-kavitrayam", "03-literature/README").
export const collections = {
  corpus: defineCollection({
    loader: glob({
      pattern: "**/*.md",
      base: "../corpus",
      generateId: ({ entry }) => entry.replace(/\.md$/, ""),
    }),
  }),
};
