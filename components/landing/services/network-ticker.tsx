"use client";

import { memo, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLoopRunning, useTurn } from "../motion/motion-store";
import { SERVICES_TURNS } from "./turns";

/*
  The interoperability ticker: the networks the adapter speaks to, stepped sideways through three
  fixed slots. On its turn the row moves on two places: in each slot the network fades out leftward
  and the next one springs in from the right (one spring, 100 / 20), so the list runs right to left
  while every slot keeps its place and every name stands whole; nothing crosses a slot's edge or runs
  out of the frame. Below lg the slots stand as rows. The rail under it shows where the window is in
  the list. Still when paused; the label carries the whole list.
*/

type Network = { id: string; name: string; classification: string };

const spring = { type: "spring", stiffness: 100, damping: 20 } as const;
const SHOWN = 3;
const STEPS_AT = [300, 1900]; // ms into the turn
const TURN_MS = 3200;
const pad = (n: number) => String(n).padStart(2, "0");

function NetworkTickerBase({ networks, label }: { networks: readonly Network[]; label: string }) {
  const running = useLoopRunning();
  const ref = useRef<HTMLDivElement>(null);
  const { isTurn, round, pass, claim } = useTurn("services", "interop", SERVICES_TURNS, ref);
  const active = running && isTurn;
  const [start, setStart] = useState(0);
  const n = networks.length;

  useEffect(() => {
    if (!active) return;
    const timers = [
      ...STEPS_AT.map((at) => window.setTimeout(() => setStart((s) => (s + 1) % n), at)),
      window.setTimeout(pass, TURN_MS),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, round, pass, n]);

  const shown = Array.from({ length: SHOWN }, (_, k) => ({ net: networks[(start + k) % n], at: (start + k) % n }));

  return (
    <div
      ref={ref}
      data-ui
      role="img"
      aria-label={label}
      onPointerEnter={claim}
      className="flex flex-1 flex-col rounded-2xl border border-line bg-canvas p-3 sm:p-4"
    >
      <div className="flex items-center justify-between gap-4 px-1 font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
        <span>Adapter · networks</span>
        <span>
          {pad(start + 1)} / {pad(n)}
        </span>
      </div>

      <ul className="mt-3 flex min-h-[11rem] flex-1 flex-col gap-2 lg:min-h-[8.5rem] lg:flex-row">
        {shown.map(({ net, at }, k) => (
          <li
            key={k}
            className={`flex min-w-0 flex-1 basis-0 rounded-xl border bg-surface px-3.5 py-2.5 lg:p-3.5 ${
              k === 0 ? "border-accent/45" : "border-line"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={net.id}
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6, transition: { duration: 0.14 } }}
                transition={spring}
                className="flex min-w-0 flex-1 items-center gap-4 lg:flex-col lg:items-stretch lg:gap-0"
              >
                <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-muted lg:justify-between">
                  <span aria-hidden className={`size-1.5 rounded-full lg:order-last ${k === 0 ? "bg-accent" : "bg-ink/20"}`} />
                  N.{pad(at + 1)}
                </span>
                <span className="min-w-0 flex-1 lg:mt-auto lg:flex-none lg:pt-6">
                  <span className="block text-[15px] leading-tight font-medium tracking-[-0.01em] text-ink">{net.name}</span>
                  <span className="mt-1 block font-mono text-[11px] leading-snug tracking-[0.05em] text-muted uppercase">
                    {net.classification}
                  </span>
                </span>
              </motion.div>
            </AnimatePresence>
          </li>
        ))}
      </ul>

      <div aria-hidden className="mt-3 grid gap-1 px-1" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {networks.map((net, i) => {
          const inWindow = (i - start + n) % n < SHOWN;
          return (
            <span
              key={net.id}
              className={`h-0.5 rounded-full transition-colors duration-300 ${inWindow ? "bg-accent" : "bg-line-strong"}`}
            />
          );
        })}
      </div>
    </div>
  );
}

export const NetworkTicker = memo(NetworkTickerBase);
