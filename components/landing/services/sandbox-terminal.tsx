"use client";

import { memo, useEffect, useRef, useState } from "react";
import { useLoopRunning, useTurn } from "../motion/motion-store";
import { SERVICES_TURNS } from "./turns";

/*
  The sandbox, typed: two commands and their answers, character by character, then the round rests on
  the finished transcript and hands the turn on. Paused and under reduced motion the whole transcript
  stands. The window takes the height its card gives it, its status line on the bottom edge. Progress
  is kept with the round it belongs to, so a new turn starts on an empty prompt and any rest shows the
  finished transcript.
*/

const SCRIPT = [
  { kind: "cmd", text: "mbi sandbox up --net zetrix" },
  { kind: "out", text: "sandbox ready" },
  { kind: "cmd", text: "mbi deploy ./registry.sol" },
  { kind: "out", text: "contract deployed, verified" },
] as const;

const TICK = 28; // ms a character
const AFTER_CMD = 10; // ticks before the answer
const AFTER_OUT = 8; // ticks before the next prompt
const HOLD = 50; // ticks on the finished transcript

const TIMELINE = (() => {
  let t = 0;
  return SCRIPT.map((line) => {
    const start = t;
    t += line.kind === "cmd" ? line.text.length + AFTER_CMD : AFTER_OUT;
    return start;
  });
})();
const TYPED = TIMELINE[TIMELINE.length - 1] + AFTER_OUT; // everything shown
const TOTAL = TYPED + HOLD;

function SandboxTerminalBase() {
  const running = useLoopRunning();
  const ref = useRef<HTMLDivElement>(null);
  const { isTurn, round, pass, claim } = useTurn("services", "sandbox", SERVICES_TURNS, ref);
  const active = running && isTurn;
  const [progress, setProgress] = useState({ round: -1, tick: 0 });
  // on its turn: the ticks typed in this round (none when the round has just begun); at rest: all of it
  const tick = active ? (progress.round === round ? progress.tick : 0) : TYPED;

  useEffect(() => {
    if (!active) return;
    let t = 0;
    const id = window.setInterval(() => {
      t += 1;
      if (t <= TYPED) setProgress({ round, tick: t });
      else if (t >= TOTAL) {
        window.clearInterval(id);
        pass();
      }
    }, TICK);
    return () => window.clearInterval(id);
  }, [active, round, pass]);

  // the line being typed carries the caret; once all is typed it waits on a fresh prompt
  const typingLine = SCRIPT.findIndex(
    (line, i) => line.kind === "cmd" && tick >= TIMELINE[i] && tick < TIMELINE[i] + line.text.length,
  );

  return (
    <div
      ref={ref}
      data-ui
      onPointerEnter={claim}
      className="flex flex-1 flex-col overflow-hidden rounded-2xl bg-ink text-[12.5px] leading-[1.7] text-[#d4d4d8] sm:text-[13px]"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-[11px] tracking-[0.06em] text-[#a3a3a8] uppercase">mbi · sandbox</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-[#6ee7b7] uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-[#34d399]" />
          Isolated
        </span>
      </div>
      <pre className="min-h-[9.5rem] flex-1 px-4 py-4 font-mono whitespace-pre-wrap">
        {SCRIPT.map((line, i) => {
          if (tick < TIMELINE[i]) return null;
          if (line.kind === "out") {
            return (
              <span key={i} className="block text-[#6ee7b7]">
                {"  "}
                {line.text}
              </span>
            );
          }
          const shown = line.text.slice(0, Math.min(line.text.length, tick - TIMELINE[i]));
          return (
            <span key={i} className="block">
              <span className="text-[#a3a3a8]">$ </span>
              <span className="text-white">{shown}</span>
              {typingLine === i ? <span aria-hidden className="ml-px inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-white/80" /> : null}
            </span>
          );
        })}
        {tick >= TYPED ? (
          <span className="block">
            <span className="text-[#a3a3a8]">$ </span>
            <span aria-hidden className="inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-white/50" />
          </span>
        ) : null}
      </pre>
      <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-2 font-mono text-[11px] tracking-[0.06em] text-[#a3a3a8] uppercase">
        <span>net · zetrix</span>
        <span>registry.sol</span>
      </div>
    </div>
  );
}

export const SandboxTerminal = memo(SandboxTerminalBase);
