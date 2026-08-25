type Tick = () => void;

const subscribers = new Set<Tick>();
let raf = 0;

function loop() {
  for (const fn of subscribers) fn();
  raf = requestAnimationFrame(loop);
}

/**
 * One rAF loop drives every scroll-animated element on the page. Each
 * component reading its own getBoundingClientRect inside a private loop
 * would multiply layout work by the number of animated nodes.
 */
export function subscribe(fn: Tick) {
  subscribers.add(fn);
  if (!raf) raf = requestAnimationFrame(loop);
  return () => {
    subscribers.delete(fn);
    if (!subscribers.size && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Entry / focus / exit progress for an element travelling through the
 * viewport. `enter` ramps 0-1 as it rises into view, `exit` ramps 0-1 as it
 * leaves past the top. Between them the element sits settled and readable.
 */
export function travel(rect: DOMRect, vh: number, stagger = 0) {
  const offset = stagger * vh * 0.06;
  const enter = clamp((vh * 0.94 - rect.top - offset) / (vh * 0.42));
  const exit = clamp((vh * 0.16 - rect.bottom) / (vh * 0.34));
  return { enter, exit, visible: enter * (1 - exit) };
}
