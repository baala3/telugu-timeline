// Draws the కాలచక్రం wheel on a canvas and keeps the wheel, the list, the detail panel,
// the era tabs and the URL hash in step with one selected event.
//
// Geometry: events sit around the circle in order (spaced by sequence, not by year, so crowded
// centuries stay readable), one ring per kind. The wheel turns so the selected event points east,
// towards the list. `pos` is the animated position; `sel` is where it is heading.

import type { WheelCitation, WheelData, WheelItem, WheelSource } from "./wheel-types";
import { createSound } from "./sound";
import markUrl from "../assets/a-mark.svg?url";

const SPAN = Math.PI * 2 * 0.93; // the arc the events occupy; the rest is the seam between last and first
const TAU = Math.PI * 2;
const WHEEL_STEP = 40; // scroll delta per event step
const HUB = 0.36; // radius of the open hub, as a fraction of the rim
const MARK_ASPECT = 515 / 361; // width / height of the అ mark's viewBox

export function startWheel() {
  const data: WheelData = JSON.parse(document.getElementById("wheel-data")!.textContent!);
  const { events, eras, kinds } = data;
  const N = events.length;
  const step = SPAN / Math.max(1, N - 1);
  const kindIndex = new Map(kinds.map((k, i) => [k.id, i]));
  const kindById = new Map(kinds.map((k) => [k.id, k]));
  const eraById = new Map(eras.map((e) => [e.id, e]));
  const eraRanges = eras.map((era) => {
    const idx = events.flatMap((e, i) => (e.era === era.id ? [i] : []));
    return { era, first: idx[0], last: idx[idx.length - 1] };
  }).filter((r) => r.first !== undefined);
  const haystack = events.map((e) => fold([
    e.title, e.te ?? "", e.summary, e.when, e.actors.join(" "),
    kindById.get(e.kind)?.label ?? "", eraById.get(e.era)?.title ?? "",
  ].join(" ")));

  const app = document.querySelector<HTMLElement>(".app")!;
  const canvas = document.querySelector<HTMLCanvasElement>(".stage canvas")!;
  const ctx = canvas.getContext("2d")!;
  const tooltip = document.querySelector<HTMLElement>(".tooltip")!;
  const list = document.querySelector<HTMLOListElement>(".list")!;
  const listPane = document.querySelector<HTMLElement>(".list-pane")!;
  const noResults = document.querySelector<HTMLElement>(".no-results")!;
  const detail = document.querySelector<HTMLElement>(".detail")!;
  const search = document.querySelector<HTMLInputElement>(".search input")!;
  const kindBoxes = [...document.querySelectorAll<HTMLInputElement>(".legend input")];
  const eraTabs = [...document.querySelectorAll<HTMLButtonElement>(".eras button")];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = getComputedStyle(document.documentElement);
  const color = (name: string) => css.getPropertyValue(name).trim();

  let visible = events.map(() => true);
  const fromHash = events.findIndex((e) => `#${e.id}` === location.hash);
  let sel = fromHash >= 0 ? fromHash : 0;
  let pos = sel;
  let hover = -1;
  let passed = sel; // the last event the pointer passed
  let landed = sel; // the last event that rang
  let size = { w: 0, h: 0 };
  let frame = 0;
  const mark = new Image();
  mark.decoding = "async";
  mark.addEventListener("load", () => draw());
  mark.src = markUrl;

  // ---------- sound ----------
  const sound = createSound();
  const ringOf = (i: number) => kindIndex.get(events[i].kind) ?? 0;

  /** Call after `pos` changes: ticks past events on the way and rings on the selected one. */
  function soundMotion() {
    const at = Math.round(pos);
    if (at === sel && landed !== sel) { landed = sel; sound.land(ringOf(sel)); }
    else if (at !== passed && visible[at]) sound.tick();
    passed = at;
  }

  // ---------- list ----------
  const items = events.map((e, i) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.style.setProperty("--c", kindById.get(e.kind)?.color ?? "#fff");
    b.innerHTML = `<span class="when">${esc(e.when)}</span><span class="title">${rich(e.title)}</span>`;
    b.addEventListener("click", () => select(i));
    li.append(b);
    list.append(li);
    return li;
  });

  // ---------- geometry ----------
  function geometry() {
    const { w, h } = size;
    const R = Math.max(80, Math.min(w, h) / 2 - 54);
    return { cx: w / 2, cy: h / 2 + 8, R };
  }
  const ringRadius = (R: number, k: number) => R * (0.5 + (k * 0.4) / Math.max(1, kinds.length - 1));
  const angleOf = (i: number, p = pos) => (i - p) * step;
  function pointOf(i: number) {
    const { cx, cy, R } = geometry();
    const a = angleOf(i);
    const r = ringRadius(R, kindIndex.get(events[i].kind) ?? 0);
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  }

  // ---------- drawing ----------
  function resize() {
    const rect = canvas.parentElement!.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    size = { w: rect.width, h: rect.height };
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    const { w, h } = size;
    const { cx, cy, R } = geometry();
    const accent = color("--w-accent");
    const muted = color("--w-muted");
    ctx.clearRect(0, 0, w, h);

    // glow and the inner chakra
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.1);
    glow.addColorStop(0, "rgba(232, 149, 74, 0.10)");
    glow.addColorStop(1, "rgba(232, 149, 74, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.1, 0, TAU); ctx.fill();
    // the chakra: short spokes around an open hub
    ctx.strokeStyle = "rgba(232, 149, 74, 0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, R * (HUB + 0.05), 0, TAU); ctx.stroke();
    for (let s = 0; s < 24; s++) {
      const a = (s / 24) * TAU - pos * step * 0.25; // the hub turns slower than the rim
      ctx.beginPath();
      ctx.moveTo(cx + R * HUB * Math.cos(a), cy + R * HUB * Math.sin(a));
      ctx.lineTo(cx + R * (HUB + 0.05) * Math.cos(a), cy + R * (HUB + 0.05) * Math.sin(a));
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx, cy, R * HUB, 0, TAU); ctx.stroke();

    // ring guides
    ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
    kinds.forEach((_, k) => { ctx.beginPath(); ctx.arc(cx, cy, ringRadius(R, k), 0, TAU); ctx.stroke(); });

    // rim, era boundaries and era names
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 1.25;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
    ctx.globalAlpha = 1;
    const current = events[sel].era;
    for (const { era, first, last } of eraRanges) {
      const a = angleOf(first - 0.5);
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.moveTo(cx + R * Math.cos(a), cy + R * Math.sin(a));
      ctx.lineTo(cx + (R + 9) * Math.cos(a), cy + (R + 9) * Math.sin(a));
      ctx.stroke();
      ctx.globalAlpha = 1;
      const arcLen = (last - first + 1) * step * (R + 20);
      ctx.fillStyle = era.id === current ? accent : muted;
      ctx.font = `${era.id === current ? 600 : 400} 11.5px "Source Serif 4", serif`;
      arcText(fit(era.title, arcLen - 10), angleOf((first + last) / 2), R + 20, cx, cy);
    }

    // the seam where the last event meets the first
    const seam = angleOf(N - 1) + (TAU - SPAN) / 2;
    ctx.strokeStyle = muted;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(cx + R * 0.45 * Math.cos(seam), cy + R * 0.45 * Math.sin(seam));
    ctx.lineTo(cx + R * Math.cos(seam), cy + R * Math.sin(seam));
    ctx.stroke();
    ctx.setLineDash([]);

    // events
    for (let i = 0; i < N; i++) {
      if (i === sel) continue;
      const { x, y } = pointOf(i);
      ctx.globalAlpha = visible[i] ? (i === hover ? 1 : 0.9) : 0.12;
      ctx.fillStyle = kindById.get(events[i].kind)?.color ?? "#fff";
      ctx.beginPath(); ctx.arc(x, y, i === hover ? 5 : 3.4, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // the selected event, with a pointer to the list
    const p = pointOf(sel);
    const kc = kindById.get(events[sel].kind)?.color ?? "#fff";
    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.65;
    ctx.setLineDash([3, 4]);
    ctx.beginPath(); ctx.moveTo(p.x + 9, p.y); ctx.lineTo(w, p.y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = kc;
    ctx.beginPath(); ctx.arc(p.x, p.y, 12, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#fff8ee";
    ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, TAU); ctx.fill();
    ctx.strokeStyle = kc;
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, TAU); ctx.stroke();
    ctx.lineWidth = 1;

    drawHub(cx, cy, R);
  }

  /** The hub: the selected event's date, era and place in the sequence, over a soft అ. */
  function drawHub(cx: number, cy: number, R: number) {
    const ev = events[sel];
    const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
    const dateSize = Math.round(clamp(R * 0.1, 14, 30));
    const eraSize = Math.round(clamp(R * 0.048, 10.5, 12.5));
    const countSize = Math.round(clamp(R * 0.05, 10, 12));
    const width = (dy: number) => 2 * Math.sqrt(Math.max(0, (R * HUB) ** 2 - dy ** 2)) - 12;

    // అ, the first letter of the alphabet, fills the hub behind the text, softened so the text reads.
    if (mark.complete && mark.naturalWidth) {
      const markW = R * HUB * 1.7;
      const markH = markW / MARK_ASPECT;
      ctx.save();
      ctx.globalAlpha = 0.22;
      ctx.filter = `blur(${Math.max(1.5, R * 0.009).toFixed(1)}px)`;
      ctx.drawImage(mark, cx - markW / 2, cy - markH / 2, markW, markH);
      ctx.restore();
    }

    type Line = { text: string; h: number; font: string; fill: string };
    const date: Line = { text: ev.when, h: dateSize * 1.2, font: `600 ${dateSize}px "Source Serif 4", serif`, fill: color("--w-accent") };
    const eraFont = `${eraSize}px "Source Serif 4", serif`;
    const full: Line[] = [
      date,
      ...wrapTwo(eraById.get(ev.era)?.title ?? "", eraFont, width(R * HUB * 0.45))
        .map((text) => ({ text, h: eraSize * 1.35, font: eraFont, fill: color("--w-ink") })),
      { text: `${sel + 1} of ${N}`, h: countSize * 1.6, font: `${countSize}px "Source Serif 4", serif`, fill: color("--w-ink-soft") },
    ];
    // Where each line's centre falls, with the stack centred in the hub.
    const layout = (lines: Line[]) => {
      let y = cy - lines.reduce((a, l) => a + l.h, 0) / 2;
      return lines.map((l) => { y += l.h; return y - l.h / 2; });
    };
    const fits = (lines: Line[], mids: number[]) => lines.every((l, i) => {
      ctx.font = l.font;
      return ctx.measureText(l.text).width <= width(Math.abs(mids[i] - cy) + l.h / 2);
    });
    // The era and count only when they fit whole; small wheels show the date alone.
    let lines = full;
    let mids = layout(lines);
    if (!fits(lines, mids)) mids = layout((lines = [date]));
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = color("--w-bg");
    ctx.shadowBlur = 10;
    lines.forEach(({ text, h, font, fill }, i) => {
      ctx.fillStyle = fill;
      ctx.font = font;
      ctx.fillText(fit(text, width(Math.abs(mids[i] - cy) + h / 2)), cx, mids[i]);
    });
    ctx.restore();
  }

  /** Splits text at the word break nearest its middle when it is wider than max. */
  function wrapTwo(text: string, font: string, max: number): string[] {
    ctx.font = font;
    if (ctx.measureText(text).width <= max) return [text];
    const words = text.split(" ");
    let best = [text];
    let bestW = Infinity;
    for (let k = 1; k < words.length; k++) {
      const parts = [words.slice(0, k).join(" "), words.slice(k).join(" ")];
      const w = Math.max(...parts.map((p) => ctx.measureText(p).width));
      if (w < bestW) { bestW = w; best = parts; }
    }
    return best;
  }

  /** Text along a circle, kept upright in the lower half. */
  function arcText(text: string, mid: number, r: number, cx: number, cy: number) {
    if (!text) return;
    const m = Math.atan2(Math.sin(mid), Math.cos(mid));
    const bottom = m > 0 && m < Math.PI;
    const widths = [...text].map((ch) => ctx.measureText(ch).width);
    const total = widths.reduce((s, x) => s + x, 0);
    let a = bottom ? m + total / (2 * r) : m - total / (2 * r);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    [...text].forEach((ch, i) => {
      const half = widths[i] / (2 * r);
      const ac = bottom ? a - half : a + half;
      ctx.save();
      ctx.translate(cx + r * Math.cos(ac), cy + r * Math.sin(ac));
      ctx.rotate(bottom ? ac - Math.PI / 2 : ac + Math.PI / 2);
      ctx.fillText(ch, 0, 0);
      ctx.restore();
      a = bottom ? a - 2 * half : a + 2 * half;
    });
  }

  /** Shorten text with an ellipsis to fit a width in the current font. */
  function fit(text: string, max: number) {
    if (ctx.measureText(text).width <= max) return text;
    let t = text;
    while (t.length > 1 && ctx.measureText(t + "…").width > max) t = t.slice(0, -1);
    return t.length > 1 ? t.trimEnd() + "…" : "";
  }

  function animate() {
    cancelAnimationFrame(frame);
    const tick = () => {
      const d = sel - pos;
      if (reduceMotion || Math.abs(d) < 0.002) pos = sel;
      else pos += d * 0.16;
      soundMotion();
      draw();
      if (pos !== sel) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  // ---------- selection ----------
  function select(i: number, { scrollList = true } = {}) {
    if (i < 0 || i >= N) return;
    sel = i;
    items.forEach((li, j) => li.firstElementChild!.toggleAttribute("aria-current", j === i));
    if (scrollList) centerList(i, !reduceMotion);
    renderDetail(events[i]);
    const era = events[i].era;
    eraTabs.forEach((t) => t.toggleAttribute("aria-current", t.dataset.era === era));
    eraTabs.find((t) => t.dataset.era === era)?.scrollIntoView({ block: "nearest", inline: "nearest" });
    history.replaceState(null, "", `#${events[i].id}`);
    animate();
  }

  function centerList(i: number, smooth: boolean) {
    const li = items[i];
    listPane.scrollTo({ top: li.offsetTop - listPane.clientHeight / 2 + li.offsetHeight / 2, behavior: smooth ? "smooth" : "auto" });
  }

  /** The next visible event from `from` in `dir` (+1 or -1), or `from` if there is none. */
  function nextVisible(from: number, dir: number) {
    for (let i = from + dir; i >= 0 && i < N; i += dir) if (visible[i]) return i;
    return from;
  }
  function nearestVisible(at: number) {
    let best = -1;
    for (let i = 0; i < N; i++) if (visible[i] && (best < 0 || Math.abs(i - at) < Math.abs(best - at))) best = i;
    return best;
  }
  const move = (dir: number) => select(nextVisible(sel, dir));

  // ---------- detail panel ----------
  const SOURCE_GROUPS: [WheelSource["kind"], string][] = [
    ["primary", "Primary sources"],
    ["secondary", "Scholarship"],
    ["reference", "Reference"],
  ];

  function renderDetail(e: WheelItem) {
    const i = events.indexOf(e);
    const kind = kindById.get(e.kind);
    const era = eraById.get(e.era)!;
    const label = (c: WheelCitation) => rich(data.sources[c.key].short + (c.loc ? `, ${c.loc}` : ""));
    const link = (s: WheelSource) =>
      s.url ? ` <a class="s-url" href="${attr(s.url)}" target="_blank" rel="noopener">${esc(new URL(s.url).host.replace(/^www\./, ""))} ↗</a>` : "";
    // Every source the event relies on, its own and its variants', given in full in place.
    // One entry per source; when it is cited at several places, list them all.
    const locs = new Map<string, string[]>();
    for (const c of [...e.sources, ...e.variants.flatMap((v) => v.sources)]) {
      const list = locs.get(c.key) ?? [];
      for (const part of (c.loc ?? "").split(/;\s*/)) if (part && !list.includes(part)) list.push(part);
      locs.set(c.key, list);
    }
    const cited: WheelCitation[] = [...locs].map(([key, l]) => ({ key, loc: l.length ? l.join("; ") : null }));
    const groups = SOURCE_GROUPS.map(([k, heading]) => {
      const list = cited.filter((c) => data.sources[c.key].kind === k);
      return list.length ? `<p class="s-group">${heading}</p><ul class="d-sources">${list.map((c) => {
        const s = data.sources[c.key];
        return `<li><span class="s-short">${label(c)}</span><span class="s-full">${rich(s.full)}${link(s)}</span>${
          s.note ? `<span class="s-note">${rich(s.note)}</span>` : ""}</li>`;
      }).join("")}</ul>` : "";
    }).join("");
    const reading = e.reading.length ? `<p class="s-group">Further reading <span>not checked for this entry</span></p><ul class="d-sources">${
      e.reading.map((k) => { const s = data.sources[k]; return `<li><span class="s-short">${rich(s.short)}</span><span class="s-full">${rich(s.full)}${link(s)}</span></li>`; }).join("")}</ul>` : "";
    const badge = e.when === "Undated" ? "Undated: placed in sequence, without a year"
      : e.when.startsWith("c. ") ? "Approximate date: an estimate or a convention" : "";
    const prev = nextVisible(i, -1), next = nextVisible(i, 1);
    // Re-rendering the same event (a filter change, the start-up pass) keeps the figure,
    // so an image that is still downloading is not thrown away and restarted.
    const oldFigure = detail.querySelector<HTMLElement>(".d-figure");
    const keepFigure = oldFigure && oldFigure.dataset.id === e.id ? oldFigure : null;
    detail.style.setProperty("--c", kind?.color ?? "#fff");
    detail.innerHTML = `
      <p class="kind"><span class="dot"></span>${esc(kind?.label ?? e.kind)}</p>
      <p class="d-when">${esc(e.when)}</p>
      ${badge ? `<p class="d-badge">${esc(badge)}</p>` : ""}
      <h2>${rich(e.title)}</h2>
      ${e.te && !e.title.includes(e.te) ? `<p class="d-te" lang="te">${esc(e.te)}</p>` : ""}
      ${e.image ? `<figure class="d-figure" data-id="${attr(e.id)}">
        <a href="${attr(e.image.page)}" target="_blank" rel="noopener"><img src="${attr(e.image.src)}" alt="${attr(e.image.caption)}" decoding="async"></a>
        <figcaption>${rich(e.image.caption)} <span class="credit">${rich(e.image.credit)} · ${esc(e.image.license)}&nbsp;· <span class="nowrap"><a href="${attr(e.image.page)}" target="_blank" rel="noopener">Wikimedia Commons ↗</a></span></span></figcaption>
      </figure>` : ""}
      <div class="d-summary">${e.summary.split(/\n+/).map((p) => `<p>${rich(p)}</p>`).join("")}</div>
      ${e.actors.length ? `<p class="d-people"><span class="label">People</span>${e.actors.map(rich).join(" · ")}</p>` : ""}
      ${e.variants.length ? `<h3>Where the sources disagree</h3><ul class="d-variants">${e.variants.map((v) =>
        `<li>${rich(v.claim)} <span class="cite">(${v.sources.map(label).join("; ")})</span></li>`).join("")}</ul>` : ""}
      <h3>The age</h3>
      <div class="d-note"><p class="d-note-title">${esc(era.title)} <span lang="te">${esc(era.te)}</span> <span class="d-era-span">${esc(era.span)}</span></p><p>${rich(era.summary)}</p></div>
      ${e.terms.length ? `<h3>Background</h3>${e.terms.map((t) =>
        `<div class="d-note"><p class="d-note-title">${t.te ? `<span lang="te">${esc(t.te)}</span> <span class="d-gloss">${esc(t.term)}</span>` : esc(t.term)}</p><p>${rich(t.note)}</p></div>`).join("")}` : ""}
      <dl class="d-meta">
        ${e.region ? `<dt>Region</dt><dd>${rich(e.region)}</dd>` : ""}
        <dt>Era</dt><dd>${esc(era.title)}</dd>
        <dt>Position</dt><dd>${i + 1} of ${N}</dd>
      </dl>
      <div class="d-chips">
        ${e.tags.map((t) => `<span class="w-chip ${attr(t)}">${esc(t)}</span>`).join("")}
        <span class="w-chip status-${attr(e.status)}" title="${e.status === "verified" ? "Checked against the sources below, at the places given" : "Not yet checked against the cited sources"}">${esc(e.status)}</span>
      </div>
      ${e.related.length ? `<h3>Travel onward to related moments</h3><div class="d-related">${e.related.map((j) =>
        `<button type="button" data-go="${j}"><small>${esc(events[j].when)}</small><span>${rich(events[j].title)}</span></button>`).join("")}</div>` : ""}
      <div class="d-nav">
        <button type="button" data-go="${prev}" ${prev === i ? "disabled" : ""}>← Earlier</button>
        <button type="button" class="copy-link">Copy link</button>
        <button type="button" data-go="${next === i ? nextVisible(-1, 1) : next}">${next === i ? "↻ Begin again" : "Later →"}</button>
      </div>
      <section class="d-src" aria-label="Sources">
        <h3>Sources</h3>
        ${groups}${reading}
      </section>`;
    const figure = detail.querySelector<HTMLElement>(".d-figure");
    if (figure && keepFigure) figure.replaceWith(keepFigure);
    else figure?.querySelector("img")?.addEventListener("error", () => { figure.hidden = true; }, { once: true });
    if (!keepFigure) detail.parentElement!.scrollTop = 0;
  }

  detail.addEventListener("click", async (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>("button");
    if (!b) return;
    if (b.dataset.go !== undefined) {
      const j = Number(b.dataset.go);
      if (!visible[j]) { search.value = ""; kindBoxes.forEach((x) => (x.checked = true)); applyFilter(); }
      select(j);
    } else if (b.classList.contains("copy-link")) {
      let ok = false;
      try { await navigator.clipboard.writeText(location.href); ok = true; } catch { /* clipboard blocked */ }
      b.textContent = ok ? "Copied ✓" : "Copy failed";
      setTimeout(() => (b.textContent = "Copy link"), 1600);
    }
  });

  // ---------- filtering ----------
  function applyFilter() {
    const q = fold(search.value.trim());
    const on = new Set(kindBoxes.filter((b) => b.checked).map((b) => b.value));
    visible = events.map((e, i) => on.has(e.kind) && (!q || haystack[i].includes(q)));
    items.forEach((li, i) => (li.hidden = !visible[i]));
    const any = visible.some(Boolean);
    noResults.hidden = any;
    if (any && !visible[sel]) select(nearestVisible(sel));
    else { centerList(sel, false); draw(); }
  }
  search.addEventListener("input", applyFilter);
  kindBoxes.forEach((b) => b.addEventListener("change", applyFilter));
  document.querySelector(".no-results .clear")!.addEventListener("click", () => {
    search.value = "";
    kindBoxes.forEach((b) => (b.checked = true));
    applyFilter();
  });

  // ---------- wheel interaction ----------
  let wheelAcc = 0;
  function onWheel(ev: WheelEvent) {
    ev.preventDefault();
    wheelAcc += Math.abs(ev.deltaY) > Math.abs(ev.deltaX) ? ev.deltaY : ev.deltaX;
    while (Math.abs(wheelAcc) >= WHEEL_STEP) {
      const dir = Math.sign(wheelAcc);
      wheelAcc -= dir * WHEEL_STEP;
      sel = nextVisible(sel, dir);
    }
    select(sel);
  }
  canvas.addEventListener("wheel", onWheel, { passive: false });
  listPane.addEventListener("wheel", onWheel, { passive: false });

  function hitTest(x: number, y: number) {
    let best = -1, bestD = 12;
    for (let i = 0; i < N; i++) {
      if (!visible[i]) continue;
      const p = pointOf(i);
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bestD) { best = i; bestD = d; }
    }
    return best;
  }

  let drag: { angle: number; pos: number; moved: boolean } | null = null;
  const local = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  canvas.addEventListener("pointerdown", (e) => {
    const { x, y } = local(e);
    const { cx, cy } = geometry();
    drag = { angle: Math.atan2(y - cy, x - cx), pos, moved: false };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    const { x, y } = local(e);
    if (drag) {
      const { cx, cy } = geometry();
      let d = Math.atan2(y - cy, x - cx) - drag.angle;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      if (Math.abs(d) > 0.02) drag.moved = true;
      if (drag.moved) {
        cancelAnimationFrame(frame);
        pos = Math.min(N - 1, Math.max(0, drag.pos - d / step));
        soundMotion();
        draw();
        return;
      }
    }
    const h = hitTest(x, y);
    if (h !== hover) {
      hover = h;
      canvas.style.cursor = h >= 0 ? "pointer" : drag ? "grabbing" : "grab";
      if (h >= 0) {
        const p = pointOf(h);
        tooltip.textContent = `${events[h].when} · ${events[h].title}`;
        tooltip.style.left = `${p.x}px`;
        tooltip.style.top = `${p.y}px`;
        tooltip.hidden = false;
      } else tooltip.hidden = true;
      draw();
    }
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!drag) return;
    const wasDrag = drag.moved;
    drag = null;
    if (wasDrag) {
      const near = nearestVisible(Math.round(pos));
      if (near >= 0) select(near);
    } else {
      const { x, y } = local(e);
      const h = hitTest(x, y);
      if (h >= 0) select(h);
    }
  });
  canvas.addEventListener("pointerleave", () => {
    hover = -1;
    tooltip.hidden = true;
    draw();
  });

  // ---------- buttons, eras, keys ----------
  document.querySelectorAll<HTMLButtonElement>("[data-jump]").forEach((b) =>
    b.addEventListener("click", () => {
      const vis = events.flatMap((_, i) => (visible[i] ? [i] : []));
      if (!vis.length) return;
      if (b.dataset.jump === "first") select(vis[0]);
      else if (b.dataset.jump === "last") select(vis[vis.length - 1]);
      else {
        const others = vis.filter((i) => i !== sel);
        select(others.length ? others[Math.floor(Math.random() * others.length)] : sel);
      }
    }),
  );
  eraTabs.forEach((t) => t.addEventListener("click", () => {
    const i = events.findIndex((e, j) => e.era === t.dataset.era && visible[j]);
    if (i >= 0) select(i);
  }));

  function enter() {
    if (app.dataset.state !== "intro") return;
    app.dataset.state = "ready";
    pos = Math.max(0, sel - 24); // a short spin into place
    landed = -1; // and ring on arrival, even at the event it started from
    select(sel);
  }
  app.querySelector(".enter")!.addEventListener("click", enter);
  app.querySelector(".intro")!.addEventListener("click", enter);
  const soundToggle = app.querySelector<HTMLButtonElement>(".sound-toggle")!;
  const showSound = () => soundToggle.setAttribute("aria-pressed", String(sound.isOn()));
  function toggleSound() {
    sound.setOn(!sound.isOn());
    showSound();
    sound.land(ringOf(sel)); // silent when just turned off
  }
  soundToggle.addEventListener("click", toggleSound);
  showSound();
  const method = app.querySelector<HTMLDialogElement>(".method")!;
  app.querySelector(".method-open")!.addEventListener("click", () => method.showModal());
  method.addEventListener("click", (e) => { if (e.target === method) method.close(); }); // click on the backdrop

  document.addEventListener("keydown", (e) => {
    if (method.open) return;
    if (app.dataset.state === "intro") { e.preventDefault(); enter(); return; }
    if (e.target === search) {
      if (e.key === "Escape") { search.value = ""; applyFilter(); search.blur(); }
      return;
    }
    if ((e.target as HTMLElement).closest?.("input, textarea")) return;
    const keys: Record<string, () => void> = {
      ArrowRight: () => move(1), ArrowDown: () => move(1), j: () => move(1),
      ArrowLeft: () => move(-1), ArrowUp: () => move(-1), k: () => move(-1),
      Home: () => select(nextVisible(-1, 1)), End: () => select(nextVisible(N, -1)),
      "/": () => search.focus(),
      m: toggleSound,
    };
    const fn = keys[e.key];
    if (fn && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); fn(); }
  });

  window.addEventListener("hashchange", () => {
    const i = events.findIndex((e) => `#${e.id}` === location.hash);
    if (i >= 0 && i !== sel) {
      app.dataset.state = "ready";
      if (!visible[i]) { search.value = ""; kindBoxes.forEach((b) => (b.checked = true)); applyFilter(); }
      select(i);
    }
  });

  // ---------- start ----------
  new ResizeObserver(resize).observe(canvas.parentElement!);
  document.fonts.ready.then(draw);
  if (fromHash >= 0) app.dataset.state = "ready";
  select(sel, { scrollList: false });
  requestAnimationFrame(() => select(sel));
}

/** Lowercase and drop Latin diacritics, so "gidugu" finds "Giḍugu". Telugu text is unchanged. */
function fold(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
const attr = esc;

/** Escaped text with each run of Telugu marked as Telugu, for its font and for screen readers. */
function rich(s: string) {
  return esc(s).replace(/[\u0C00-\u0C7F\u200C]+(?: [\u0C00-\u0C7F\u200C]+)*/g, (t) => `<span lang="te">${t}</span>`);
}
