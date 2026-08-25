"use client";

import { useEffect, useRef } from "react";
import { clamp, easeOutCubic, subscribe, travel } from "@/lib/scrollTicker";

type Props = {
  /** Final number to land on. */
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

/** A stat that counts up as it scrolls into view, and back down on the way out. */
export default function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let cur = 0;
    let last = "";

    return subscribe(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -vh || rect.top > vh * 2) return;

      const t = travel(rect, vh);
      cur += (t.enter - cur) * 0.1;

      const n = value * easeOutCubic(clamp(cur));
      const text =
        prefix + n.toLocaleString("en-IN", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) + suffix;

      if (text !== last) {
        el.textContent = text;
        last = text;
      }
    });
  }, [value, decimals, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}
