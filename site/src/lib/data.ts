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

export function era(id: string): Era | undefined {
  return data().eras.find((e) => e.id === id);
}

export function source(key: string): Source {
  const s = data().sources.find((x) => x.key === key);
  if (!s) throw new Error(`Unknown source ${key}`);
  return s;
}

export function event(id: string): TimelineEvent {
  const e = data().events.find((x) => x.id === id);
  if (!e) throw new Error(`Unknown event ${id}`);
  return e;
}

export const eraNumber = (e: Era) => Number(e.id.slice(0, 2)) + 1;

export { TAGS, KINDS };
export type { Data, Era, Source, TimelineEvent };
