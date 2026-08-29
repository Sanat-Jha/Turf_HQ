export type SequenceId = "throw" | "hit" | "miss" | "six" | "pbhero";

/* ══════════════════════════════════════════════════════════════════════════
   ⚙️  PLAYBACK SPEED — THIS IS THE KNOB. EDIT THESE NUMBERS.
   ══════════════════════════════════════════════════════════════════════════

   `vhPerFrame` is the scroll "frame rate". It is how much scrolling (measured
   in viewport heights, so 10 = one full screen of scrolling) is spent on a
   single frame of the sequence.

     LOWER  (e.g. 5)  -> frames fly past, short page, snappy but choppier
     HIGHER (e.g. 14) -> frames linger, long page, slow and cinematic

   Because adjacent frames are cross-faded (see `blendFrames`), motion stays
   continuous at any value — raising this makes it smoother, not steppier.

   `smoothing` is how hard the canvas chases your scroll position each tick:
     LOWER  (0.06) -> silky, heavy, trails behind your scroll
     HIGHER (0.35) -> tight and immediate, closer to raw scroll
   ══════════════════════════════════════════════════════════════════════════ */

export const PLAYBACK = {
  /** Default scroll distance per frame, in viewport heights. */
  vhPerFrame: 6.5,

  /** Scroll-follow easing, 0-1. Lower is smoother. */
  smoothing: 0.11,

  /** Cross-fade between adjacent frames so stills read as continuous motion. */
  blendFrames: true,

  /**
   * Per-section overrides — one entry per animated section.
   * Leave a value out to inherit the defaults above.
   */
  sections: {
    /** Hero: the run-up and delivery (37 frames). */
    throw: { vhPerFrame: 6.5, smoothing: 0.1 },
    /** The shot: batsman comes down the track (44 frames). */
    hit: { vhPerFrame: 6, smoothing: 0.11 },
    /** The drop: fielder spills the catch (43 frames). */
    miss: { vhPerFrame: 6, smoothing: 0.11 },
    /** The six: ball into the netting (23 frames). */
    six: { vhPerFrame: 8, smoothing: 0.1 },
    /** Pickleball hero: dolly-in on the receiver, scrubbed back out (72 frames). */
    pbhero: { vhPerFrame: 2.8, smoothing: 0.12 },
  } satisfies Record<SequenceId, { vhPerFrame?: number; smoothing?: number }>,
};

/* ── Curtain geometry ──────────────────────────────────────────────────────
   Every solid section is revealed and dismissed by a wipe painted over a
   frame that is still pinned and motionless underneath. Both the section's
   negative top margin and the frame section's lead-in are derived from these
   numbers, so they must stay in sync with `.cover` / `.body` in
   page.module.css, which repeat them as literal vh values.
   ────────────────────────────────────────────────────────────────────────── */

/** Sticky canvas height. One viewport. Do not change. */
export const PIN_VH = 100;

/** Scroll length of a curtain's entry wipe. Higher = slower reveal. */
export const WIPE_IN_VH = 90;

/** Scroll length of a curtain's exit wipe. Higher = slower dissolve. */
export const WIPE_OUT_VH = 90;

/**
 * Scroll a frame section holds on frame 0 after it pins, before playback
 * starts. Deliberately smaller than WIPE_OUT_VH: the sequence begins moving
 * while the curtain above it is still dissolving, rather than waiting for the
 * transition to finish. Lower = the animation starts earlier.
 */
export const FRAME_LEAD_VH = 40;

/** Pulls a solid section up so its entry wipe paints over a pinned frame. */
export const UNDERLAP_IN_VH = PIN_VH + WIPE_IN_VH;

/** Pulls a frame section up so it is already pinned when the exit wipe starts. */
export const UNDERLAP_OUT_VH = PIN_VH + WIPE_OUT_VH;

/* ────────────────────────────────────────────────────────────────────────── */

export const SEQUENCES: Record<SequenceId, { count: number }> = {
  throw: { count: 37 },
  hit: { count: 44 },
  miss: { count: 43 },
  six: { count: 23 },
  pbhero: { count: 72 },
};

/** Scroll runway a sequence needs to play through once, in viewport heights. */
export function playVh(id: SequenceId) {
  const per = PLAYBACK.sections[id]?.vhPerFrame ?? PLAYBACK.vhPerFrame;
  return SEQUENCES[id].count * per;
}

export function smoothingFor(id: SequenceId) {
  return PLAYBACK.sections[id]?.smoothing ?? PLAYBACK.smoothing;
}

/** basePath is not applied to raw string URLs, so prefix it by hand. */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function framePath(id: SequenceId, index: number) {
  return `${BASE}/frames/${id}/${String(index + 1).padStart(3, "0")}.webp`;
}

/** Cue = a block of copy pinned to a slice of the sequence's scroll progress. */
export type Cue = {
  from: number;
  to: number;
  kicker?: string;
  title: string;
  sub?: string;
  align?: "left" | "center" | "right";
};
