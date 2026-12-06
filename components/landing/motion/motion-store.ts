"use client";

import { useCallback, useEffect, useSyncExternalStore, type RefObject } from "react";

/**
 * The page-wide motion switch (WCAG 2.2.2). The header's toggle writes `data-motion-paused` on <html>
 * (CSS loops read it); the script-driven loops subscribe here. The choice is kept across visits;
 * the head script in app/layout.tsx applies it before the first paint.
 */

const ATTR = "data-motion-paused";
export const MOTION_STORAGE_KEY = "mbi-motion";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = () => document.documentElement.hasAttribute(ATTR);
const getServerSnapshot = () => false;

export function setMotionPaused(paused: boolean) {
  const root = document.documentElement;
  if (paused) root.setAttribute(ATTR, "");
  else root.removeAttribute(ATTR);
  try {
    localStorage.setItem(MOTION_STORAGE_KEY, paused ? "paused" : "running");
  } catch {
    // storage can be off (private mode); the switch still works for this visit
  }
  listeners.forEach((listener) => listener());
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribeReduced(listener: () => void) {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener("change", listener);
  return () => mq.removeEventListener("change", listener);
}

/**
 * Turn-taking for card loops that share a section: one moves while the others rest on their finished
 * frame, so a screen never holds two movers. A loop runs one round on its turn, then passes to the
 * next loop that is on screen (a loop off screen gives its turn up, so the loops a visitor sees never
 * wait on one they cannot); hovering a card claims the turn (a loop restarts on hover). `round` counts
 * the turns handed out, so a loop that gets the turn back runs again.
 */
type Conductor = { order: readonly string[]; current: number; round: number; seen: Map<string, boolean>; listeners: Set<() => void> };
const conductors = new Map<string, Conductor>();

function conductor(group: string, order: readonly string[]) {
  let c = conductors.get(group);
  if (!c) {
    c = { order, current: 0, round: 0, seen: new Map(), listeners: new Set() };
    conductors.set(group, c);
  }
  return c;
}

function handTo(c: Conductor, index: number) {
  c.current = index;
  c.round += 1;
  c.listeners.forEach((l) => l());
}

export function useTurn(group: string, id: string, order: readonly string[], ref?: RefObject<Element | null>) {
  const c = conductor(group, order);
  /** the round this loop holds the turn in, or -1 */
  const round = useSyncExternalStore(
    (l) => {
      c.listeners.add(l);
      return () => {
        c.listeners.delete(l);
      };
    },
    () => (c.order[c.current] === id ? c.round : -1),
    () => (order[0] === id ? 0 : -1),
  );

  useEffect(() => {
    const el = ref?.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => c.seen.set(id, entry.isIntersecting));
    io.observe(el);
    return () => {
      io.disconnect();
      c.seen.delete(id);
    };
  }, [c, id, ref]);

  /** hand the turn to the next loop in the group that is on screen */
  const pass = useCallback(() => {
    if (c.order[c.current] !== id) return;
    const n = c.order.length;
    let next = (c.current + 1) % n;
    for (let k = 1; k <= n; k++) {
      const i = (c.current + k) % n;
      if (c.seen.get(c.order[i]) !== false) {
        next = i;
        break;
      }
    }
    handTo(c, next);
  }, [c, id]);

  /** take the turn now (hover) */
  const claim = useCallback(() => {
    if (c.order[c.current] === id) return;
    handTo(c, c.order.indexOf(id));
  }, [c, id]);

  return { isTurn: round >= 0, round, pass, claim };
}

const noSubscribe = () => () => {};

/** False on the server and in the hydration render, true once the client has taken the page over. */
function useHydrated() {
  return useSyncExternalStore(noSubscribe, () => true, () => false);
}

/** True once hydrated, while the visitor allows motion and has not paused it: a loop may run. */
export function useLoopRunning() {
  const paused = useMotionPaused();
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(reducedQuery).matches,
    () => true, // the server renders every loop at rest
  );
  const hydrated = useHydrated();
  return hydrated && !paused && !reduced;
}
