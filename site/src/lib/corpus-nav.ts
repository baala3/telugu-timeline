// The corpus as a navigable tree: sections in order, each with its README and documents.

import { getCollection, type CollectionEntry } from "astro:content";

export type CorpusEntry = CollectionEntry<"corpus">;

export interface Section {
  id: string;
  title: string;
  readme: CorpusEntry;
  docs: { entry: CorpusEntry; title: string }[];
}

export function titleOf(entry: CorpusEntry): string {
  const line = (entry.body ?? "").split("\n").find((l) => l.startsWith("# "));
  return line ? line.slice(2).replace(/[*_`]/g, "").trim() : entry.id;
}

export async function corpusTree(): Promise<{ root: CorpusEntry; sections: Section[] }> {
  const entries = await getCollection("corpus");
  const byId = new Map(entries.map((e) => [e.id, e]));
  const root = byId.get("README");
  if (!root) throw new Error("corpus/README.md is missing");
  const sectionIds = [...new Set(entries.map((e) => e.id.split("/")).filter((p) => p.length === 2).map((p) => p[0]))].sort();
  const sections = sectionIds.map((id) => {
    const readme = byId.get(`${id}/README`);
    if (!readme) throw new Error(`corpus/${id}/README.md is missing`);
    const docs = entries
      .filter((e) => e.id.startsWith(`${id}/`) && e.id !== `${id}/README`)
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((entry) => ({ entry, title: titleOf(entry) }));
    return { id, title: titleOf(readme), readme, docs };
  });
  return { root, sections };
}
