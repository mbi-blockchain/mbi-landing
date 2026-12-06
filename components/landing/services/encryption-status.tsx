"use client";

import { memo, useEffect } from "react";
import { stagger, useAnimate } from "framer-motion";
import { LockKeyIcon } from "@phosphor-icons/react";
import { useLoopRunning, useTurn } from "../motion/motion-store";
import { SERVICES_TURNS } from "./turns";

/*
  Data security and privacy as a live status: a sealed record breathing inside its rings, and what is
  shared from it (a proof, never the data). One slow breath a turn (3.2 s, the rings 0.35 s apart),
  then the turn passes on; still when paused. The status takes the height its card gives it.
*/

const RINGS = [0, 1, 2];
const FIELDS = [
  { label: "Identity", value: "Verified" },
  { label: "Document", value: "Encrypted" },
  { label: "Shared", value: "Proof only" },
] as const;

function EncryptionStatusBase() {
  const running = useLoopRunning();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const { isTurn, round, pass, claim } = useTurn("services", "security", SERVICES_TURNS, scope);
  const active = running && isTurn;

  useEffect(() => {
    if (!active) return;
    let live = true;
    const breath = animate(
      "[data-ring]",
      { scale: [1, 1.06, 1], opacity: [0.9, 0.35, 0.9] },
      { duration: 3.2, ease: "easeInOut", delay: stagger(0.35) },
    );
    breath.then(() => {
      if (live) pass();
    });
    return () => {
      live = false;
      breath.stop();
    };
  }, [active, round, animate, pass]);

  return (
    <div
      ref={scope}
      data-ui
      onPointerEnter={claim}
      className="grid flex-1 grid-cols-1 content-center items-center gap-6 xl:grid-cols-[auto_minmax(0,1fr)] xl:gap-8"
    >
      <div className="relative mx-auto grid size-36 place-items-center xl:mx-0">
        {RINGS.map((i) => (
          <span
            key={i}
            data-ring
            aria-hidden
            className="absolute rounded-full border border-accent/30"
            style={{ inset: `${i * 16}px`, opacity: 0.9 }}
          />
        ))}
        <span className="relative grid size-16 place-items-center rounded-full bg-accent text-white">
          <LockKeyIcon weight="light" size={26} aria-hidden />
        </span>
      </div>

      <dl className="divide-y divide-line rounded-2xl border border-line bg-canvas px-4">
        {FIELDS.map((f) => (
          <div key={f.label} className="flex items-center justify-between gap-4 py-3">
            <dt className="font-mono text-[11px] tracking-[0.06em] text-muted uppercase">{f.label}</dt>
            <dd className="flex items-center gap-2 text-[14px] font-medium text-ink">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export const EncryptionStatus = memo(EncryptionStatusBase);
