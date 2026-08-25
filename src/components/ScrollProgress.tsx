"use client";

import { useEffect, useRef } from "react";
import { clamp, subscribe } from "@/lib/scrollTicker";
import styles from "./ScrollProgress.module.css";

/** Thin innings-progress bar pinned to the top of the viewport. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cur = 0;

    return subscribe(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? clamp(window.scrollY / max) : 0;
      cur += (p - cur) * 0.16;
      el.style.transform = `scaleX(${cur})`;
    });
  }, []);

  return (
    <div className={styles.track} aria-hidden>
      <div ref={ref} className={styles.fill} />
    </div>
  );
}
