// The data contract between index.astro (which builds it) and wheel.ts (which draws it).

export interface WheelCitation { key: string; loc: string | null }

export interface WheelImage {
  /** A Commons thumbnail, sized for the panel. */
  src: string;
  /** The file's page on Wikimedia Commons, with its full licence. */
  page: string;
  caption: string;
  credit: string;
  license: string;
}

export interface WheelTerm { term: string; te: string | null; note: string }

export interface WheelItem {
  id: string;
  kind: string;
  era: string;
  when: string;
  title: string;
  te: string | null;
  summary: string;
  actors: string[];
  tags: string[];
  status: string;
  variants: { claim: string; sources: WheelCitation[] }[];
  sources: WheelCitation[];
  /** Source keys offered as further reading, not checked for this event. */
  reading: string[];
  region: string | null;
  terms: WheelTerm[];
  image: WheelImage | null;
  /** Indexes of related events, in wheel order. */
  related: number[];
}

export interface WheelSource {
  short: string;
  kind: "primary" | "secondary" | "reference";
  /** The full reference as plain text: author, title, publisher, year. */
  full: string;
  url: string | null;
  note: string | null;
}

export interface WheelData {
  kinds: { id: string; label: string; color: string }[];
  eras: { id: string; title: string; te: string; span: string; summary: string }[];
  events: WheelItem[];
  sources: Record<string, WheelSource>;
}
