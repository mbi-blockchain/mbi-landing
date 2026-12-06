"use client";

import { memo, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import type { NetworkId } from "../data/content";

/*
  The adapter's topology: one integration point (MBI Adapter) fanning out to five networks. Pick a
  network (click, or arrow keys along the list) and its wire lights, the selection slides over to it
  (one shared layoutId) beneath the other networks, never over their names, and the inspector below
  swaps to its classification. Nothing moves on its own.
  The card takes the height its column gives it; the drawing grows into it.
*/

type Network = { id: NetworkId; name: string; classification: string };

const spring = { type: "spring", stiffness: 100, damping: 20 } as const;

// % of the drawing box
const HUB = { x: 17, y: 50 };
const JUNCTION_X = 34;
const NODE_LEFT = 46;
const ROW_Y = [10, 30, 50, 70, 90];

const spoke = (y: number) => `M ${HUB.x} ${HUB.y} H ${JUNCTION_X} V ${y} H ${NODE_LEFT}`;

function TopologyInspectorBase({ networks }: { networks: readonly Network[] }) {
  const [active, setActive] = useState<NetworkId>(networks[0].id);
  const reduced = useReducedMotion();
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const index = networks.findIndex((n) => n.id === active);
  const current = networks[index];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = networks.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? i === last
          ? 0
          : i + 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? i === 0
            ? last
            : i - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(networks[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div data-moment-block data-ui className="flex flex-1 flex-col rounded-[2rem] border border-line bg-canvas p-4 shadow-diffuse sm:p-6">
      <div className="flex items-center justify-between gap-4 px-1 pb-4">
        <span className="mono-label text-[11px] text-muted">Fig. 02 · Adapter topology</span>
        <span className="mono-label text-[11px] text-muted">
          {String(index + 1).padStart(2, "0")} / {String(networks.length).padStart(2, "0")}
        </span>
      </div>

      {/* the drawing */}
      <div className="bp-grid relative min-h-[320px] w-full flex-1 rounded-[1.25rem] border border-line bg-surface sm:min-h-[360px]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          {ROW_Y.map((y, i) =>
            i === index ? null : (
              <path
                key={y}
                d={spoke(y)}
                fill="none"
                stroke="rgb(17 18 20 / 0.28)"
                strokeWidth={1}
                strokeDasharray="3 5"
                vectorEffect="non-scaling-stroke"
              />
            ),
          )}
          <motion.path
            key={`spoke-${active}`}
            d={spoke(ROW_Y[index])}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        {/* the one integration point */}
        <div
          className="absolute w-[26%] max-w-[148px] -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
        >
          <div className="grid aspect-[4/3] place-content-center rounded-xl bg-ink px-2 text-center text-canvas">
            <span className="text-[13px] leading-tight font-semibold tracking-[-0.01em] sm:text-[15px]">MBI Adapter</span>
            <span className="mono-label mt-1 text-[9px] leading-tight text-[#a3a3a8] sm:text-[10px]">Single integration point</span>
          </div>
        </div>

        {/* the five networks: the tabs of the inspector */}
        <LayoutGroup id={uid}>
          <div role="tablist" aria-label="Blockchain networks" aria-orientation="vertical">
            {networks.map((n, i) => {
              const selected = n.id === active;
              return (
                <button
                  key={n.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${n.id}`}
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(n.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`absolute flex min-h-11 -translate-y-1/2 items-center gap-2 rounded-lg border px-2.5 text-left transition-colors duration-200 ${
                    selected ? "z-0 border-transparent text-canvas" : "z-[1] border-line-strong bg-surface text-ink hover:border-ink/40"
                  }`}
                  style={{ left: `${NODE_LEFT}%`, top: `${ROW_Y[i]}%`, maxWidth: `${100 - NODE_LEFT - 3}%` }}
                >
                  {selected ? (
                    <motion.span
                      layoutId="adapter-selection"
                      aria-hidden
                      className="absolute inset-0 rounded-lg bg-accent"
                      transition={reduced ? { duration: 0 } : spring}
                    />
                  ) : null}
                  <span
                    aria-hidden
                    className={`relative size-1.5 shrink-0 rounded-full ${selected ? "bg-canvas" : "bg-ink/25"}`}
                  />
                  <span className="relative text-[12px] leading-[1.15] font-medium sm:text-[13px]">{n.name}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      {/* the inspector */}
      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${current.id}`}
        className="px-1 pt-5"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] sm:gap-8"
          >
            <div>
              <p className="text-[22px] leading-tight font-medium tracking-[-0.02em] text-ink">{current.name}</p>
              <p className="mt-2 inline-flex rounded-full bg-accent-tint px-2.5 py-1 font-mono text-[12px] font-medium tracking-[0.04em] text-accent-deep uppercase">
                {current.classification}
              </p>
            </div>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 text-[14px] leading-snug">
              <dt className="font-mono text-[12px] tracking-[0.04em] text-muted uppercase">Connects through</dt>
              <dd className="text-ink">MBI Adapter</dd>
              <dt className="font-mono text-[12px] tracking-[0.04em] text-muted uppercase">Interface</dt>
              <dd className="text-ink">Standardised APIs</dd>
              <dt className="font-mono text-[12px] tracking-[0.04em] text-muted uppercase">Lock-in</dt>
              <dd className="text-ink">None, blockchain-agnostic</dd>
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export const TopologyInspector = memo(TopologyInspectorBase);
