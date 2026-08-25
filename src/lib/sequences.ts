export type SequenceId = "throw" | "hit" | "miss" | "six";

export const SEQUENCES: Record<SequenceId, { count: number }> = {
  throw: { count: 37 },
  hit: { count: 44 },
  miss: { count: 43 },
  six: { count: 23 },
};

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
