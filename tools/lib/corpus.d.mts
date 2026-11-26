// Types for tools/lib/corpus.mjs, so the TypeScript website can use the loader directly.

export type Tag = "scholarly" | "traditional" | "disputed" | "folk";
export type Kind = "language" | "script" | "scholarship" | "literature" | "song" | "polity";
export type Status = "unverified" | "verified";

export interface Citation { key: string; loc?: string }
export interface Variant { claim: string; sources: Citation[] }
/** A Wikimedia Commons file and the credit its licence requires. */
export interface EventImage { file: string; caption: string; credit: string; license: string }

export interface Term { key: string; term: string; te?: string; note: string; usedBy: string[] }

export interface TimelineEvent {
  id: string;
  era: string;
  kind: Kind;
  year?: number;
  end?: number;
  approx?: boolean;
  when: string;
  title: string;
  te?: string;
  summary: string;
  actors?: string[];
  tags?: Tag[];
  variants?: Variant[];
  sources: Citation[];
  /** Further reading: relevant sources not checked for this event's claims. */
  reading?: string[];
  region?: string;
  /** Glossary keys explained beside the event. */
  terms?: string[];
  image?: EventImage;
  detail?: string;
  status: Status;
  verified_on?: string;
}

export interface Era {
  id: string;
  title: string;
  te: string;
  start?: number;
  end?: number;
  summary: string;
  span: string;
  events: TimelineEvent[];
}

export interface Source {
  key: string;
  short: string;
  kind: "primary" | "secondary" | "reference";
  title: string;
  author?: string;
  te?: string;
  publisher?: string;
  year?: number;
  url?: string;
  note?: string;
  citedBy: string[];
  readBy: string[];
}

export interface Data { eras: Era[]; sources: Source[]; glossary: Term[]; events: TimelineEvent[]; errors: string[] }

export const ROOT: string;
export const TAGS: Record<Tag, string>;
export const KINDS: Record<Kind, string>;
export const STATUSES: Status[];
export const SOURCE_KINDS: Source["kind"][];
export function formatYear(y: number): string;
export function formatWhen(e: { year?: number; end?: number; approx?: boolean }): string;
export function formatEraSpan(e: { start?: number; end?: number }): string;
export function loadData(opts?: { root?: string }): Data;
