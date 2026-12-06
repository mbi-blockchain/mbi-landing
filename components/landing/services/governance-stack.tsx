"use client";

import { memo, useEffect, useId, useRef, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { CheckIcon } from "@phosphor-icons/react";
import { useLoopRunning, useTurn } from "../motion/motion-store";
import { SERVICES_TURNS } from "./turns";

/*
  A transaction passing the governance and compliance layers, one checkpoint at a time: the cursor
  (one shared layoutId) springs down the stack, each layer ticks as it is passed, then the round
  rests on its finished frame and hands the turn on. The stack takes the height its card gives it.
  The rows and their code chips are drawn in hairlines only, lifted over the cursor: the light slides
  beneath their words from one row to the next and never covers the row it leaves. Progress is kept
  with the round it belongs to, so a new turn starts at the first layer and any rest (paused, reduced
  motion, another loop's turn) shows the finished frame.
*/

const LAYERS = [
  { code: "REQ", label: "Transaction request", meta: "Received" },
  { code: "GOV", label: "Governance policy", meta: "Rules applied" },
  { code: "STD", label: "Standards & compliance", meta: "ISO / GS1" },
  { code: "LDG", label: "Ledger record", meta: "Tamper-proof" },
] as const;

const STEP_MS = 750;
const spring = { type: "spring", stiffness: 100, damping: 20 } as const;
const pad = (n: number) => String(n).padStart(2, "0");

function GovernanceStackBase() {
  const running = useLoopRunning();
  const ref = useRef<HTMLDivElement>(null);
  const { isTurn, round, pass, claim } = useTurn("services", "governance", SERVICES_TURNS, ref);
  const active = running && isTurn;
  const [progress, setProgress] = useState({ round: -1, step: 0 });
  // on its turn: the layers passed in this round (none yet when the round has just begun); at rest: all
  const step = active ? (progress.round === round ? progress.step : 0) : LAYERS.length;
  const uid = useId();

  useEffect(() => {
    if (!active) return;
    let s = 0;
    const id = window.setInterval(() => {
      s += 1;
      if (s <= LAYERS.length) setProgress({ round, step: s });
      else {
        window.clearInterval(id);
        pass();
      }
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [active, round, pass]);

  const cursor = Math.min(step, LAYERS.length - 1);
  const recorded = step >= LAYERS.length;

  return (
    <LayoutGroup id={uid}>
      <div ref={ref} data-ui onPointerEnter={claim} className="flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-4 px-1 pb-3 font-mono text-[11px] tracking-[0.06em] text-muted uppercase">
          <span>Checkpoint</span>
          <span>
            {pad(cursor + 1)} / {pad(LAYERS.length)}
          </span>
        </div>

        <ol className="relative flex flex-1 flex-col gap-2">
          {LAYERS.map((layer, i) => {
            const done = i < step;
            const here = i === cursor && !recorded;
            return (
              <li key={layer.code} className="relative flex min-h-14 flex-1">
                {here ? (
                  <motion.span
                    layoutId="governance-cursor"
                    aria-hidden
                    className="absolute inset-0 rounded-xl border border-accent/45 bg-accent-tint"
                    transition={spring}
                  />
                ) : null}
                <div
                  className={`relative z-[1] flex flex-1 items-center gap-3 rounded-xl border px-3.5 sm:px-4 ${
                    here ? "border-transparent" : "border-line"
                  }`}
                >
                  <span className="grid h-7 w-11 shrink-0 place-items-center rounded-md border border-line-strong font-mono text-[11px] font-medium tracking-[0.06em] text-ink">
                    {layer.code}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] leading-tight font-medium text-ink">{layer.label}</span>
                    <span className="mt-0.5 block font-mono text-[11px] tracking-[0.04em] text-muted uppercase">{layer.meta}</span>
                  </span>
                  <span
                    aria-hidden
                    className={`grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${
                      done ? "border-accent bg-accent text-white" : here ? "border-accent" : "border-line-strong"
                    }`}
                  >
                    {done ? <CheckIcon weight="light" size={13} /> : here ? <span className="size-1.5 rounded-full bg-accent" /> : null}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>

        <p
          className={`mt-3 flex items-center gap-2 px-1 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors duration-200 ${
            recorded ? "text-accent-deep" : "text-muted"
          }`}
        >
          <span aria-hidden className="size-1.5 rounded-full bg-current" />
          {recorded ? "Recorded on the ledger" : "Checking"}
        </p>
      </div>
    </LayoutGroup>
  );
}

export const GovernanceStack = memo(GovernanceStackBase);
