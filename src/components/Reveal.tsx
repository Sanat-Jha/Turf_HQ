"use client";

import { ElementType, useEffect, useRef } from "react";
import { subscribe, travel } from "@/lib/scrollTicker";

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: ElementType;
  /** Ordering within a group — later items arrive slightly later. */
  stagger?: number;
  /** Travel distance in px on the way in. */
  distance?: number;
  /** Horizontal drift in px; negative slides in from the left. */
  driftX?: number;
  /** Blur applied at the extremes of the travel, in px. */
  blur?: number;
  /** Scale applied at the extremes. 0 disables. */
  scale?: number;
  /** Fade and lift back out as the element leaves past the top. */
  exit?: boolean;
};

/**
 * Drives entry -> focus -> exit purely from scroll position rather than a
 * one-shot IntersectionObserver toggle, so scrubbing back up replays it.
 */
export default function Reveal({
  children,
  className,
  as: Tag = "div",
  stagger = 0,
  distance = 46,
  driftX = 0,
  blur = 5,
  scale = 0.04,
  exit = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let cur = 0;
    let curExit = 0;

    return subscribe(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -vh || rect.top > vh * 2) return;

      const t = travel(rect, vh, stagger);
      cur += (t.enter - cur) * 0.14;
      curExit += ((exit ? t.exit : 0) - curExit) * 0.14;

      const inv = 1 - cur;
      const y = inv * distance - curExit * distance * 0.55;
      const x = inv * driftX;
      const b = (inv + curExit) * blur;
      const s = 1 - (inv + curExit * 0.6) * scale;

      el.style.opacity = String(Math.max(0, cur * (1 - curExit)));
      el.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
      el.style.filter = b > 0.12 ? `blur(${b}px)` : "";
    });
  }, [stagger, distance, driftX, blur, scale, exit]);

  return (
    <Tag ref={ref} className={className} style={{ opacity: 0, willChange: "transform, opacity" }}>
      {children}
    </Tag>
  );
}
