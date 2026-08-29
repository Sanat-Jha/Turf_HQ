"use client";

import { useEffect, useRef, useState } from "react";
import {
  Cue,
  FRAME_LEAD_VH,
  PIN_VH,
  PLAYBACK,
  SEQUENCES,
  SequenceId,
  UNDERLAP_OUT_VH,
  WIPE_IN_VH,
  framePath,
  playVh,
  smoothingFor,
} from "@/lib/sequences";
import { clamp, easeOutCubic, subscribe } from "@/lib/scrollTicker";
import styles from "./FrameSequence.module.css";

type Props = {
  id: SequenceId;
  cues?: Cue[];
  /** Auto-play the sequence once after load, then hand control back to scroll. */
  intro?: boolean;
  showLoader?: boolean;
  eager?: boolean;
  /**
   * Pull the section up under the preceding solid one and hold frame 0 while
   * that section's curtain wipes away. False only for the hero, which has
   * nothing above it.
   */
  leadIn?: boolean;
  /**
   * Scroll drives the sequence backwards. At rest it shows the LAST frame and
   * scrolling rewinds toward the first — pairs with `introHold`, which leaves
   * the playhead exactly where the intro finished.
   */
  reverse?: boolean;
  /** Intro plays forward once and stays on the last frame instead of rewinding. */
  introHold?: boolean;
  /** Fade the stage out across the tail of the scroll runway. */
  fadeOut?: boolean;
  children?: React.ReactNode;
};

/** Ramp 0-1 across [from, to] with soft ends. Cues pinned to 0 or 1 skip that side. */
function fade(p: number, from: number, to: number) {
  const ramp = 0.08;
  const rise = from <= 0 ? 1 : clamp((p - from) / ramp);
  const fall = to >= 1 ? 1 : 1 - clamp((p - (to - ramp)) / ramp);
  return clamp(Math.min(rise, fall));
}

export default function FrameSequence({
  id,
  cues = [],
  intro = false,
  showLoader = false,
  eager = false,
  leadIn = true,
  reverse = false,
  introHold = false,
  fadeOut = false,
  children,
}: Props) {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cueRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordCache = useRef<HTMLElement[][]>([]);
  const [armed, setArmed] = useState(eager);
  const [progressPct, setProgressPct] = useState(0);
  const [ready, setReady] = useState(false);
  const readyRef = useRef(false);

  const count = SEQUENCES[id].count;
  const play = playVh(id);
  /* pinned viewport + frame-0 hold + playback + the next curtain's entry wipe */
  const lead = leadIn ? FRAME_LEAD_VH : 0;
  const heightVh = PIN_VH + lead + play + WIPE_IN_VH;

  /* Arm loading once the section is within 1.5 viewports. */
  useEffect(() => {
    if (armed) return;
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setArmed(true);
          io.disconnect();
        }
      },
      { rootMargin: "150% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [armed]);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<boolean[]>([]);

  useEffect(() => {
    if (!armed) return;
    let cancelled = false;
    const images: HTMLImageElement[] = [];
    const loaded: boolean[] = new Array(count).fill(false);
    let done = 0;

    for (let i = 0; i < count; i++) {
      const img = new Image();
      img.decoding = "async";
      const settle = () => {
        if (cancelled) return;
        loaded[i] = true;
        done++;
        setProgressPct(Math.round((done / count) * 100));
        if (done === count) {
          readyRef.current = true;
          setReady(true);
        }
      };
      img.onload = settle;
      img.onerror = settle;
      img.src = framePath(id, i);
      images[i] = img;
    }

    imagesRef.current = images;
    loadedRef.current = loaded;
    readyRef.current = false;
    return () => {
      cancelled = true;
    };
  }, [armed, count, id]);

  /* Cache the per-word spans once so the draw loop never queries the DOM. */
  useEffect(() => {
    wordCache.current = cueRefs.current.map((node) =>
      node ? Array.from(node.querySelectorAll<HTMLElement>("[data-word]")) : []
    );
  }, [cues]);

  useEffect(() => {
    if (!armed) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let current = 0;
    let cueCurrent = 0;
    let lastKey = "";
    let introStart: number | null = null;
    let introActive = intro;
    /* Gates the cue copy. 0 hides it through the intro's forward play so the
       delivery lands clean; it ramps to 1 as the sequence rewinds. */
    let introGate = intro ? 0 : 1;
    const ease = smoothingFor(id);

    const releaseIntro = () => {
      introActive = false;
    };
    if (intro) {
      window.addEventListener("wheel", releaseIntro, { passive: true });
      window.addEventListener("touchstart", releaseIntro, { passive: true });
      window.addEventListener("keydown", releaseIntro);
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        lastKey = "";
      }
    };
    resize();
    window.addEventListener("resize", resize);

    /* Nearest decoded frame, so the canvas never flashes empty mid-load. */
    const resolve = (idx: number) => {
      const loaded = loadedRef.current;
      if (loaded[idx]) return idx;
      for (let step = 1; step < count; step++) {
        if (loaded[idx - step]) return idx - step;
        if (loaded[idx + step]) return idx + step;
      }
      return -1;
    };

    const paint = (idx: number, alpha: number) => {
      const img = imagesRef.current[idx];
      if (!img || !img.naturalWidth) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      ctx.globalAlpha = 1;
    };

    const unsubscribe = subscribe(() => {
      resize();

      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const playPx = (play / 100) * vh;
      const leadPx = (lead / 100) * vh;
      /* Progress holds at 0 through the lead-in, so the frame is motionless
         while the section above it wipes away. */
      const scrolled = playPx > 0 ? clamp((-rect.top - leadPx) / playPx) : 0;

      /* In reverse the playhead starts on the last frame and rewinds as you
         scroll, which is exactly where an `introHold` intro leaves it. */
      let target = reverse ? 1 - scrolled : scrolled;
      cueCurrent += (scrolled - cueCurrent) * ease;

      /* Attract-play on load. Waits for every frame to decode, so the clip
         runs at full rate instead of stuttering through a partial set. */
      if (introActive) {
        if (!readyRef.current) {
          target = introHold ? 0 : target;
          current = target;
          introStart = null;
        } else {
          const now = performance.now();
          if (introStart === null) introStart = now;
          const t = now - introStart;
          const OUT = introHold ? 2600 : 1700;
          const HOLD = 450;
          const BACK = 750;
          if (introHold) {
            /* Play forward once and stop on the last frame. */
            if (t < OUT) {
              target = easeOutCubic(t / OUT);
              introGate = easeOutCubic(clamp((t / OUT - 0.5) / 0.5));
            } else {
              introActive = false;
            }
          } else if (t < OUT) {
            target = easeOutCubic(t / OUT);
          } else if (t < OUT + HOLD) {
            target = 1;
          } else if (t < OUT + HOLD + BACK) {
            const k = (t - OUT - HOLD) / BACK;
            target = 1 - easeOutCubic(k);
            introGate = easeOutCubic(clamp(k * 1.35));
          } else {
            introActive = false;
          }
        }
      }
      if (!introActive && introGate < 1) {
        introGate += (1 - introGate) * 0.09;
        if (introGate > 0.999) introGate = 1;
      }

      current += (target - current) * (introActive ? 1 : ease);
      if (Math.abs(target - current) < 0.00005) current = target;

      /* Cross-fade neighbouring frames so the stills read as continuous motion. */
      const exact = current * (count - 1);
      const base = Math.min(count - 1, Math.max(0, Math.floor(exact)));
      const frac = PLAYBACK.blendFrames ? exact - base : 0;
      const a = resolve(base);
      const b = resolve(Math.min(base + 1, count - 1));

      const key = `${a}:${b}:${Math.round(frac * 60)}`;
      if (a >= 0 && key !== lastKey) {
        paint(a, 1);
        if (b >= 0 && b !== a && frac > 0.01) paint(b, frac);
        lastKey = key;
      }

      if (fadeOut && stageRef.current) {
        /* Starts late and keeps a faint trace of the court rather than going to
           pure black, so the tail of the rewind is still readable. */
        const f = 1 - clamp((cueCurrent - 0.58) / 0.42);
        stageRef.current.style.opacity = String(0.06 + 0.94 * f);
      }

      for (let i = 0; i < cues.length; i++) {
        const node = cueRefs.current[i];
        if (!node) continue;
        const o = fade(cueCurrent, cues[i].from, cues[i].to) * introGate;
        node.style.opacity = String(o);
        node.style.visibility = o < 0.008 ? "hidden" : "visible";

        /* Words glide in on a stagger, driven by the same cue progress. */
        const words = wordCache.current[i];
        if (words) {
          for (let w = 0; w < words.length; w++) {
            const lag = clamp((o - w * 0.045) / Math.max(0.25, 1 - w * 0.045));
            const inv = 1 - lag;
            words[w].style.transform = `translate3d(0,${inv * 45}%,0) rotate(${inv * 2.5}deg)`;
            words[w].style.opacity = String(lag);
            words[w].style.filter = inv > 0.04 ? `blur(${inv * 7}px)` : "";
          }
        }
      }
    });

    return () => {
      unsubscribe();
      window.removeEventListener("resize", resize);
      window.removeEventListener("wheel", releaseIntro);
      window.removeEventListener("touchstart", releaseIntro);
      window.removeEventListener("keydown", releaseIntro);
    };
  }, [armed, count, cues, id, intro, play, lead, reverse, introHold, fadeOut]);

  return (
    <section
      ref={wrapRef}
      className={styles.wrap}
      style={{
        height: `${heightVh}vh`,
        marginTop: leadIn ? `-${UNDERLAP_OUT_VH}vh` : undefined,
      }}
    >
      <div className={styles.sticky}>
        <div ref={stageRef} className={styles.stage}>
          <canvas ref={canvasRef} className={styles.canvas} />
          <div className={styles.vignette} aria-hidden />
        </div>

        <div className={styles.cues}>
          {cues.map((cue, i) => (
            <div
              key={i}
              ref={(el) => {
                cueRefs.current[i] = el;
              }}
              className={[styles.cue, styles[cue.align ?? "center"]].join(" ")}
              style={{ opacity: 0, visibility: "hidden" }}
            >
              {cue.kicker ? <span className={styles.kicker}>{cue.kicker}</span> : null}
              <h2 className={styles.cueTitle}>
                {/* No clipping mask here — it would crop the text-shadow that
                    keeps these titles legible over the bright frames. */}
                {cue.title.split(" ").map((word, w) => (
                  <span key={w} data-word className={styles.word}>
                    {word}
                  </span>
                ))}
              </h2>
              {cue.sub ? <p className={styles.cueSub}>{cue.sub}</p> : null}
            </div>
          ))}
        </div>

        {children}

        {showLoader && !ready ? (
          <div className={styles.loader}>
            <span className={styles.loaderLabel}>Rolling the arm over… {progressPct}%</span>
            <span className={styles.loaderTrack}>
              <span className={styles.loaderFill} style={{ width: `${progressPct}%` }} />
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
