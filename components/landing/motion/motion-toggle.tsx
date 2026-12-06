"use client";

import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { setMotionPaused, useMotionPaused } from "./motion-store";

/** One switch for every perpetual loop on the page, always in the header. */
export function MotionToggle() {
  const paused = useMotionPaused();
  return (
    <button
      type="button"
      aria-pressed={paused}
      aria-label="Pause animations"
      title={paused ? "Play animations" : "Pause animations"}
      onClick={() => setMotionPaused(!paused)}
      className="grid size-11 shrink-0 place-items-center lg:size-10 rounded-full border border-ink/30 text-ink transition-[background-color,border-color] duration-150 ease-[var(--ease-ui)] hover:border-ink/40 hover:bg-ink/[0.04] active:scale-[0.96]"
    >
      {paused ? <PlayIcon weight="light" size={16} aria-hidden /> : <PauseIcon weight="light" size={16} aria-hidden />}
    </button>
  );
}
