/**
 * basePath is not applied to raw string URLs, so static assets referenced from
 * JS have to carry it themselves. Mirrors framePath() in sequences.ts.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return `${BASE}${path.startsWith("/") ? path : `/${path}`}`;
}
