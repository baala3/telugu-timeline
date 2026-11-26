// Build-time access to the structured data. Loads once per build and fails the build on invalid data.

import { loadData, TAGS, KINDS, type Data, type Era, type Source, type TimelineEvent } from "../../../tools/lib/corpus.mjs";

let cached: Data | undefined;

export function data(): Data {
  if (!cached) {
    const loaded = loadData({ root: __REPO_ROOT__ });
    if (loaded.errors.length) {
      throw new Error(`Invalid data. Run \`npm run check\` at the repository root.\n${loaded.errors.join("\n")}`);
    }
    cached = loaded;
  }
  return cached;
}

export function source(key: string): Source {
  const s = data().sources.find((x) => x.key === key);
  if (!s) throw new Error(`Unknown source ${key}`);
  return s;
}

export { TAGS, KINDS };
export type { Data, Era, Source, TimelineEvent };
