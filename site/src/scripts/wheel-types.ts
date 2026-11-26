// The data contract between index.astro (which builds it) and wheel.ts (which draws it).

export interface WheelCitation { key: string; loc: string | null }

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
}

export interface WheelSource {
  short: string;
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
