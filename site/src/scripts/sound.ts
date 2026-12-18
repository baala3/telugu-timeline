// The wheel's sounds, synthesized with Web Audio so there are no audio files to load or license:
// a feather-light tick as an event passes the pointer, and a small bell when the wheel lands on one.
//
// Each ring has its own note, rising outwards through Mohanam, a pentatonic raga of Carnatic
// music, so any two events sound well together.

const SA = 440; // the tonic, in Hz
const MOHANAM = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3]; // S R2 G3 P D2
const BELL = [ // partials: frequency ratio, level, seconds to fade
  [1, 0.03, 0.35],
  [2, 0.008, 0.2],
];
const TICK = { frequency: 4200, q: 2, level: 0.03, seconds: 0.012 }; // a burst of filtered noise
const ATTACK = 0.003; // seconds; short, but enough that a sound does not start with a pop
const VOLUME = 1;
const TICK_GAP = 35; // ms; a fast spin purrs rather than buzzes
const BELL_GAP = 110; // ms; a held arrow key ticks rather than ringing every event
const STORAGE_KEY = "telugu-timeline:sound";

const noteOf = (ring: number) => SA * MOHANAM[ring % MOHANAM.length] * 2 ** Math.floor(ring / MOHANAM.length);

export function createSound() {
  let on = readPreference();
  let ctx: AudioContext | null = null;
  let out: GainNode | null = null;
  let noise: AudioBuffer | null = null;
  let lastTick = -Infinity;
  let lastBell = -Infinity;

  // Browsers allow audio only after a gesture, and may suspend it again later (a phone call, say),
  // so every gesture makes sure it is running.
  function unlock() {
    if (!on || !("AudioContext" in window)) return;
    if (!ctx) {
      ctx = new AudioContext();
      out = ctx.createGain();
      out.gain.value = VOLUME;
      out.connect(ctx.destination);
      noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * TICK.seconds), ctx.sampleRate);
      noise.getChannelData(0).forEach((_, i, samples) => { samples[i] = Math.random() * 2 - 1; });
    }
    if (ctx.state !== "running") ctx.resume().catch(() => { /* not a gesture the browser accepts */ });
  }
  for (const type of ["pointerdown", "pointerup", "click", "keydown"]) {
    document.addEventListener(type, unlock, { capture: true, passive: true });
  }

  /** A gain that rises to `level` and fades out over `seconds`, connected to the output. */
  function envelope(level: number, seconds: number) {
    const t = ctx!.currentTime;
    const gain = ctx!.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(level, t + ATTACK);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
    gain.connect(out!);
    return gain;
  }

  /** An event passed the pointer. */
  function tick() {
    const now = performance.now();
    // While audio is still starting, ticks would pile up and sound all at once.
    if (!on || ctx?.state !== "running" || now - lastTick < TICK_GAP) return;
    lastTick = now;
    const source = ctx.createBufferSource();
    source.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = TICK.frequency;
    filter.Q.value = TICK.q;
    source.connect(filter).connect(envelope(TICK.level, TICK.seconds));
    source.start();
  }

  /** The wheel landed on an event on this ring. */
  function land(ring: number) {
    const now = performance.now();
    if (!on || !ctx) return;
    if (now - lastBell < BELL_GAP) return tick();
    lastBell = now;
    for (const [ratio, level, seconds] of BELL) {
      const osc = ctx.createOscillator();
      osc.frequency.value = noteOf(ring) * ratio;
      osc.connect(envelope(level, seconds));
      osc.start();
      osc.stop(ctx.currentTime + seconds);
    }
  }

  /** Turns sound on or off, and remembers the choice. */
  function setOn(value: boolean) {
    on = value;
    try { localStorage.setItem(STORAGE_KEY, on ? "on" : "off"); } catch { /* storage blocked */ }
    if (on) unlock();
    // Fade rather than cut, so a bell that is still ringing stops cleanly.
    if (ctx && out) out.gain.setTargetAtTime(on ? VOLUME : 0, ctx.currentTime, 0.015);
  }

  return { tick, land, setOn, isOn: () => on };
}

function readPreference() {
  try { return localStorage.getItem(STORAGE_KEY) !== "off"; } catch { return true; }
}
