"use client";

import { ElementType, useEffect, useRef } from "react";
import { clamp, subscribe, travel } from "@/lib/scrollTicker";
import styles from "./GlideText.module.css";

type Props = {
  text: string;
  className?: string;
  as?: ElementType;
  /** Per-word arrival offset. Higher = a longer ripple across the line. */
  spread?: number;
  exit?: boolean;
};

/**
 * Headline that glides in word by word from behind a clipping mask, driven by
 * scroll position. Newlines in `text` become hard line breaks.
 */
export default function GlideText({
  text,
  className,
  as: Tag = "h2",
  spread = 0.055,
  exit = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const words = useRef<HTMLElement[]>([]);

  const lines = text.split("\n").map((line) => line.split(" "));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    words.current = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));

    let cur = 0;
    let curExit = 0;

    return subscribe(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -vh || rect.top > vh * 2) return;

      const t = travel(rect, vh);
      cur += (t.enter - cur) * 0.14;
      curExit += ((exit ? t.exit : 0) - curExit) * 0.14;

      const nodes = words.current;
      for (let i = 0; i < nodes.length; i++) {
        const span = Math.max(0.2, 1 - i * spread);
        const p = clamp((cur - i * spread) / span);
        const q = clamp((curExit - i * spread * 0.5) / span);
        const inv = 1 - p;
        nodes[i].style.transform = `translate3d(0,${inv * 105 - q * 60}%,0) rotate(${
          inv * 4
        }deg)`;
        nodes[i].style.opacity = String(Math.max(0, p * (1 - q)));
      }
    });
  }, [spread, exit, text]);

  return (
    <Tag ref={ref} className={[styles.root, className].filter(Boolean).join(" ")}>
      {lines.map((line, l) => (
        <span key={l} className={styles.line}>
          {line.map((word, w) => (
            <span key={w} className={styles.mask}>
              <span data-word className={styles.word}>
                {word}
              </span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
