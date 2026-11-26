// The data contract between wheel.astro (which builds it) and wheel.ts (which draws it).

export interface WheelLink { label: string; href: string }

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
  variants: { claim: string; sources: WheelLink[] }[];
  sources: WheelLink[];
  detail: string | null;
  timeline: string;
}

export interface WheelData {
  kinds: { id: string; label: string; color: string }[];
  eras: { id: string; title: string; te: string; span: string; summary: string; href: string }[];
  events: WheelItem[];
}
