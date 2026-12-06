"use client";

import { memo, useEffect, useMemo, useRef } from "react";
import { useMotionPaused } from "../motion/motion-store";

/*
  The three partnership tracks as one map round MBI, drawn by the skill's diagram kit
  (public/assets/diagrams, loaded as it ships, never bundled): MBI the ink core, the tracks its
  branches, each track's own words its leaves. One pulse cycle of 3.2 s runs out along the branches
  while the map is on screen and restarts when the pointer enters; on a phone and under reduced motion
  it holds one still. The page's motion switch stops it too; its own pause disc sits in its corner.
  It mounts after hydration into an element React leaves empty, so the drawing never meets React's DOM.
  The panel is marked as drawn UI (data-ui) like the page's other drawn modules, and the drawing as the
  kit's diagram (data-diagram, its spec): what moves inside them is the picture's, not the page's.
*/

type Branch = { label: string; leaves: readonly string[] };
type Diagram = { play(): void; pause(): void; destroy(): void };
type DiagramKit = { default: { mount(el: HTMLElement, spec: object): Diagram } };

const KIT = "/assets/diagrams/";

function loadKitCss(): Promise<void> {
  return new Promise((resolve) => {
    let link = document.querySelector<HTMLLinkElement>("link[data-dg-css]");
    if (link?.sheet) return resolve();
    if (!link) {
      link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = `${KIT}diagram.css`;
      link.dataset.dgCss = "";
      document.head.appendChild(link);
    }
    link.addEventListener("load", () => resolve(), { once: true });
    link.addEventListener("error", () => resolve(), { once: true });
  });
}

function TrackMapBase({ core, branches, alt }: { core: string; branches: readonly Branch[]; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const diagram = useRef<Diagram | null>(null);
  const paused = useMotionPaused();
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
    const d = diagram.current;
    if (!d) return;
    if (paused) d.pause();
    else d.play();
  }, [paused]);

  const spec = useMemo(
    () => ({
      layout: "hub",
      alt,
      center: { label: core },
      spokes: branches.map((b) => ({ label: b.label, children: b.leaves.map((label) => ({ label })) })),
    }),
    [core, branches, alt],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let live = true;
    const src = `${KIT}diagram.js`;
    Promise.all([loadKitCss(), import(/* webpackIgnore: true */ src) as Promise<DiagramKit>])
      .then(([, kit]) => {
        if (!live) return;
        diagram.current = kit.default.mount(el, spec);
        if (pausedRef.current) diagram.current.pause();
      })
      .catch(() => {
        // the map is the tracks' picture, never their only copy: the rows beside it hold every word
      });
    return () => {
      live = false;
      diagram.current?.destroy();
      diagram.current = null;
    };
  }, [spec]);

  return (
    <div
      data-ui
      className="panel relative flex-1 overflow-hidden rounded-[2rem] border border-line bg-surface shadow-diffuse [--accent-ink:#ffffff] [--accent:var(--color-accent)] [--card:var(--color-surface)] [--font-text:var(--font-geist)] [--ink:var(--color-ink)] [--muted:var(--color-muted)]"
    >
      <div ref={ref} className="dg" data-diagram={JSON.stringify(spec)} />
    </div>
  );
}

export const TrackMap = memo(TrackMapBase);
