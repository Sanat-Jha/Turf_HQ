"use client";

import { useEffect, useRef, useState } from "react";
import {
  Cue,
  FRAME_LEAD_VH,
  PIN_VH,
  UNDERLAP_OUT_VH,
  WIPE_IN_VH,
} from "@/lib/sequences";
import { asset } from "@/lib/asset";
import { clamp, subscribe } from "@/lib/scrollTicker";
import frame from "./FrameSequence.module.css";
import styles from "./ImageStage.module.css";

type Props = {
  src: string;
  alt: string;
  /** Scroll runway for the pinned image, in viewport heights. */
  playVh?: number;
  cues?: Cue[];
  /** Start and end zoom. The image drifts between them as you scroll. */
  zoom?: [number, number];
  /** Horizontal / vertical drift in percent across the whole runway. */
  pan?: [number, number];
  leadIn?: boolean;
  eager?: boolean;
  children?: React.ReactNode;
};

/**
 * The still-image counterpart to FrameSequence. Same pinning geometry and cue
 * system, but instead of swapping frames it drifts a single photograph — so
 * the pickleball stills carry the same scroll language as the cricket
 * sequences without needing a frame set.
 */
export default function ImageStage({
  src,
  alt,
  playVh = 170,
  cues = [],
  zoom = [1.16, 1.02],
  pan = [0, 0],
  leadIn = true,
  eager = false,
  children,
}: Props) {
  const wrapRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const cueRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordCache = useRef<HTMLElement[][]>([]);
  const [armed, setArmed] = useState(eager);

  const lead = leadIn ? FRAME_LEAD_VH : 0;
  const heightVh = PIN_VH + lead + playVh + WIPE_IN_VH;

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

  useEffect(() => {
    wordCache.current = cueRefs.current.map((node) =>
      node ? Array.from(node.querySelectorAll<HTMLElement>("[data-word]")) : []
    );
  }, [cues]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;

    let current = 0;

    return subscribe(() => {
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -vh || rect.top > vh * 2) return;

      const playPx = (playVh / 100) * vh;
      const leadPx = (lead / 100) * vh;
      const target = playPx > 0 ? clamp((-rect.top - leadPx) / playPx) : 0;
      current += (target - current) * 0.11;

      const z = zoom[0] + (zoom[1] - zoom[0]) * current;
      img.style.transform = `translate3d(${pan[0] * current}%, ${
        pan[1] * current
      }%, 0) scale(${z})`;

      for (let i = 0; i < cues.length; i++) {
        const node = cueRefs.current[i];
        if (!node) continue;
        const c = cues[i];
        const ramp = 0.08;
        const rise = c.from <= 0 ? 1 : clamp((current - c.from) / ramp);
        const fall = c.to >= 1 ? 1 : 1 - clamp((current - (c.to - ramp)) / ramp);
        const o = clamp(Math.min(rise, fall));

        node.style.opacity = String(o);
        node.style.visibility = o < 0.008 ? "hidden" : "visible";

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
  }, [cues, lead, pan, playVh, zoom]);

  return (
    <section
      ref={wrapRef}
      className={frame.wrap}
      style={{
        height: `${heightVh}vh`,
        marginTop: leadIn ? `-${UNDERLAP_OUT_VH}vh` : undefined,
      }}
    >
      <div className={frame.sticky}>
        <img
          ref={imgRef}
          className={styles.image}
          src={asset(src)}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
        <div className={frame.vignette} aria-hidden />

        <div className={frame.cues}>
          {cues.map((cue, i) => (
            <div
              key={i}
              ref={(el) => {
                cueRefs.current[i] = el;
              }}
              className={[frame.cue, frame[cue.align ?? "center"]].join(" ")}
              style={{ opacity: 0, visibility: "hidden" }}
            >
              {cue.kicker ? <span className={frame.kicker}>{cue.kicker}</span> : null}
              <h2 className={frame.cueTitle}>
                {cue.title.split(" ").map((word, w) => (
                  <span key={w} data-word className={frame.word}>
                    {word}
                  </span>
                ))}
              </h2>
              {cue.sub ? <p className={frame.cueSub}>{cue.sub}</p> : null}
            </div>
          ))}
        </div>

        {children}
      </div>
    </section>
  );
}
