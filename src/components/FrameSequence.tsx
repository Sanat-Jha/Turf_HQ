"use client";

import { useEffect, useRef, useState } from "react";
import { Cue, SEQUENCES, SequenceId, framePath } from "@/lib/sequences";
import styles from "./FrameSequence.module.css";

type Props = {
  id: SequenceId;
  /** Total scroll runway for the pinned canvas, in viewport heights. */
  lengthVh: number;
  cues?: Cue[];
  /** Auto-play the sequence once after load, then hand control back to scroll. */
  intro?: boolean;
  /** Render the preload bar (hero only - later sections load quietly). */
  showLoader?: boolean;
  eager?: boolean;
  className?: string;
  children?: React.ReactNode;
};

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Ramp 0 to 1 across [from, to] with soft ends, so copy never pops.
 * Cues pinned to the very start or end of a sequence skip the ramp on that
 * side — otherwise a `from: 0` cue would sit invisible until you scrolled.
 */
function fade(p: number, from: number, to: number) {
  const ramp = 0.07;
  const rise = from <= 0 ? 1 : clamp((p - from) / ramp);
  const fall = to >= 1 ? 1 : 1 - clamp((p - (to - ramp)) / ramp);
  return clamp(Math.min(rise, fall));
}

export default function FrameSequence({
  id,
  lengthVh,
  cues = [],
  intro = false,
  showLoader = false,
  eager = false,
  className,
  children,
}: Props) {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cueRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [armed, setArmed] = useState(eager);
  const [progressPct, setProgressPct] = useState(0);
  const [ready, setReady] = useState(false);

  const count = SEQUENCES[id].count;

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

  /* Preload every frame of the sequence. */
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
        if (done === count) setReady(true);
      };
      img.onload = settle;
      img.onerror = settle;
      img.src = framePath(id, i);
      images[i] = img;
    }

    imagesRef.current = images;
    loadedRef.current = loaded;
    return () => {
      cancelled = true;
    };
  }, [armed, count, id]);

  /* Scroll-driven draw loop. */
  useEffect(() => {
    if (!armed) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let raf = 0;
    let current = 0;
    let cueCurrent = 0;
    let lastDrawn = -1;
    let introStart: number | null = null;
    let introActive = intro;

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
        lastDrawn = -1;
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

    const paint = (idx: number) => {
      const img = imagesRef.current[idx];
      if (!img || !img.naturalWidth) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };

    const scrollProgress = () => {
      const rect = wrap.getBoundingClientRect();
      const runway = rect.height - window.innerHeight;
      if (runway <= 0) return 0;
      return clamp(-rect.top / runway);
    };

    const tick = (now: number) => {
      resize();
      const scrolled = scrollProgress();
      let target = scrolled;

      /* Copy tracks scroll only, so the intro never blinks the headline away. */
      cueCurrent += (scrolled - cueCurrent) * 0.16;

      /* Attract-play on load: run the delivery once, hold, ease back to the top. */
      if (introActive) {
        if (introStart === null) introStart = now;
        const t = now - introStart;
        const OUT = 1600;
        const HOLD = 450;
        const BACK = 700;
        if (t < OUT) target = easeOutCubic(t / OUT);
        else if (t < OUT + HOLD) target = 1;
        else if (t < OUT + HOLD + BACK) target = 1 - easeOutCubic((t - OUT - HOLD) / BACK);
        else introActive = false;
      }

      /* Lerp toward target so frame-to-frame motion stays buttery. */
      current += (target - current) * (introActive ? 1 : 0.16);
      if (Math.abs(target - current) < 0.0005) current = target;

      const idx = resolve(Math.round(current * (count - 1)));
      if (idx >= 0 && idx !== lastDrawn) {
        paint(idx);
        lastDrawn = idx;
      }

      for (let i = 0; i < cues.length; i++) {
        const node = cueRefs.current[i];
        if (!node) continue;
        const o = fade(cueCurrent, cues[i].from, cues[i].to);
        node.style.opacity = String(o);
        node.style.transform = "translate3d(0," + (1 - o) * 26 + "px,0)";
        node.style.visibility = o < 0.01 ? "hidden" : "visible";
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("wheel", releaseIntro);
      window.removeEventListener("touchstart", releaseIntro);
      window.removeEventListener("keydown", releaseIntro);
    };
  }, [armed, count, cues, intro]);

  return (
    <section
      ref={wrapRef}
      className={[styles.wrap, className].filter(Boolean).join(" ")}
      style={{ height: lengthVh + "vh" }}
    >
      <div className={styles.sticky}>
        <canvas ref={canvasRef} className={styles.canvas} />
        <div className={styles.vignette} aria-hidden />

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
              <h2 className={styles.cueTitle}>{cue.title}</h2>
              {cue.sub ? <p className={styles.cueSub}>{cue.sub}</p> : null}
            </div>
          ))}
        </div>

        {children}

        {showLoader && !ready ? (
          <div className={styles.loader}>
            <span className={styles.loaderLabel}>Rolling the arm over… {progressPct}%</span>
            <span className={styles.loaderTrack}>
              <span className={styles.loaderFill} style={{ width: progressPct + "%" }} />
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
