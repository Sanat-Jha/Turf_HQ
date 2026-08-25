"use client";

import { useEffect, useMemo, useRef } from "react";
import { WIPE_IN_VH, WIPE_OUT_VH } from "@/lib/sequences";
import { clamp, subscribe } from "@/lib/scrollTicker";
import styles from "./TileCurtain.module.css";

export type Pattern = "bars" | "honeycomb" | "blinds" | "grid";

type Props = {
  pattern: Pattern;
  /** The solid colour this curtain paints. */
  color: string;
  /**
   * How far the tiles trail one another, 0-1. Higher spreads the arrival out
   * so the segments land in more distinct steps.
   */
  stagger?: number;
  className?: string;
};

type Tile = {
  style: React.CSSProperties;
  /** 0-1 arrival order on the way in. */
  inOrder: number;
  /** 0-1 departure order on the way out. */
  outOrder: number;
  origin: string;
  axis: "x" | "y" | "both";
};

const DEFAULT_STAGGER = 0.62;

function buildTiles(pattern: Pattern): Tile[] {
  const tiles: Tile[] = [];

  if (pattern === "bars") {
    const N = 14;
    for (let i = 0; i < N; i++) {
      tiles.push({
        style: { left: `${(i * 100) / N}%`, top: "-1%", width: `${100 / N + 0.2}%`, height: "102%" },
        inOrder: i / (N - 1),
        outOrder: 1 - i / (N - 1),
        origin: "50% 100%",
        axis: "y",
      });
    }
    return tiles;
  }

  if (pattern === "blinds") {
    const N = 11;
    for (let i = 0; i < N; i++) {
      tiles.push({
        style: { top: `${(i * 100) / N}%`, left: "-1%", height: `${100 / N + 0.2}%`, width: "102%" },
        inOrder: i / (N - 1),
        // Leaves from the bottom up, so it never mirrors the entry.
        outOrder: 1 - i / (N - 1),
        origin: i % 2 === 0 ? "0% 50%" : "100% 50%",
        axis: "x",
      });
    }
    return tiles;
  }

  if (pattern === "grid") {
    const C = 10;
    const R = 6;
    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        // Diagonal sweep in, radial dissolve out.
        const diag = (r / (R - 1) + c / (C - 1)) / 2;
        const dx = c / (C - 1) - 0.5;
        const dy = r / (R - 1) - 0.5;
        tiles.push({
          style: {
            left: `${(c * 100) / C}%`,
            top: `${(r * 100) / R}%`,
            width: `${100 / C + 0.3}%`,
            height: `${100 / R + 0.3}%`,
          },
          inOrder: diag,
          outOrder: clamp(Math.hypot(dx, dy) / 0.707),
          origin: "50% 50%",
          axis: "both",
        });
      }
    }
    return tiles;
  }

  /* honeycomb — offset hex grid, opening outward from the centre */
  const C = 11;
  const R = 8;
  const w = 13;
  const h = 17;
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      const x = c * w * 0.76 - w * 0.4;
      const y = r * h * 0.98 + (c % 2 ? h * 0.49 : 0) - h * 0.5;
      const dx = x / 100 - 0.5;
      const dy = y / 100 - 0.5;
      const dist = clamp(Math.hypot(dx, dy) / 0.85);
      tiles.push({
        style: {
          left: `${x}%`,
          top: `${y}%`,
          width: `${w * 1.06}%`,
          height: `${h * 1.06}%`,
          clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        },
        inOrder: dist,
        outOrder: 1 - dist,
        origin: "50% 50%",
        axis: "both",
      });
    }
  }
  return tiles;
}

/**
 * Paints a solid section into and out of view over a frame that is still
 * pinned underneath, so the animation behind never scrolls during a
 * transition. Sticky with a negative bottom margin: it takes no space in
 * flow and stays pinned for the whole section bar the final viewport.
 */
export default function TileCurtain({
  pattern,
  color,
  stagger = DEFAULT_STAGGER,
  className,
}: Props) {
  const layerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  const tiles = useMemo(() => buildTiles(pattern), [pattern]);

  useEffect(() => {
    const layer = layerRef.current;
    const sheet = sheetRef.current;
    const section = layer?.parentElement;
    if (!layer || !sheet || !section) return;

    return subscribe(() => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) return;

      const inPx = (WIPE_IN_VH / 100) * vh;
      const outPx = (WIPE_OUT_VH / 100) * vh;
      const pinned = rect.height - vh;
      const scrolled = -rect.top;

      const inP = clamp(scrolled / inPx);
      /* Exit begins outPx before the pin ends, which lands while the section's
         own content is still scrolling up rather than after it has cleared. */
      const outP = clamp((scrolled - (pinned - outPx)) / outPx);

      const nodes = tileRefs.current;
      for (let i = 0; i < tiles.length; i++) {
        const node = nodes[i];
        if (!node) continue;
        const t = tiles[i];

        const a = clamp((inP - t.inOrder * stagger) / (1 - stagger));
        const b = clamp((outP - t.outOrder * stagger) / (1 - stagger));
        const v = a * (1 - b);

        node.style.opacity = v > 0.001 ? "1" : "0";
        node.style.transform =
          t.axis === "y"
            ? `scaleY(${v})`
            : t.axis === "x"
              ? `scaleX(${v})`
              : `scale(${v})`;
      }

      /* Backstop: a plain sheet fills any seam between tiles once they meet,
         and lifts again before they break apart. */
      const solid = clamp((inP - 0.82) / 0.18) * (1 - clamp((outP - 0.02) / 0.18));
      sheet.style.opacity = String(solid);
    });
  }, [tiles, stagger]);

  return (
    <div
      ref={layerRef}
      className={[styles.layer, className].filter(Boolean).join(" ")}
      data-curtain
      aria-hidden
    >
      <div ref={sheetRef} className={styles.sheet} style={{ background: color, opacity: 0 }} />
      {tiles.map((t, i) => (
        <div
          key={i}
          ref={(el) => {
            tileRefs.current[i] = el;
          }}
          className={styles.tile}
          style={{
            ...t.style,
            background: color,
            transformOrigin: t.origin,
            transform: "scale(0)",
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}
