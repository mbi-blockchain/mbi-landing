/*
  Loading states drawn in the geometry of what loads: the catalog while the backend's list streams in, and
  a specification sheet's sections while its full record is fetched. No spinner: blocks where the words and
  pictures will stand, pulsing softly (the header's motion switch pauses them; reduced motion stills them).
*/

import type { ReactNode } from "react";

const bone = "motion-loop animate-pulse rounded-md bg-ink/6";

/** A line of text in bone: the box takes the text's own type classes and is one line tall, the bone sits on it. */
function Line({ type = "", w }: { type?: string; w: string }) {
  return (
    <div className={`flex h-lh items-center ${type}`}>
      <div className={`${bone} h-[0.8em] ${w}`} />
    </div>
  );
}

/** A listing card in bone, box for box (ProductCard): every line as tall as the text that will stand there. */
function CardBones({ spotlight = false }: { spotlight?: boolean }) {
  const price = (
    <div>
      <Line type="mono-label text-[11px]" w="w-24" />
      <Line type={`mt-1.5 font-mono leading-snug ${spotlight ? "text-[15px] xl:text-[17px]" : "text-[14px]"}`} w="w-48" />
    </div>
  );
  // the button's own heights: btn, md:btn-sm
  const button = <div className={`${bone} h-12 w-36 shrink-0 rounded-full md:h-10 ${spotlight ? "md:mt-5" : ""}`} />;

  return (
    <div
      className={`flex h-full flex-col rounded-2xl border border-stone-200/90 bg-white shadow-[0_20px_40px_-15px_rgba(17,18,20,0.06)] ${
        spotlight ? "p-6 md:grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-x-8 md:p-8" : "p-6"
      }`}
    >
      <div className="flex flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className={`${bone} ${spotlight ? "h-18 w-28 rounded-2xl" : "h-12 w-18 rounded-xl"}`} />
          <Line type={`font-mono text-[11px] ${spotlight ? "md:hidden" : ""}`} w="w-8" />
        </div>
        <Line type={spotlight ? "mt-6 text-[24px] leading-[1.1] md:text-[28px]" : "mt-5 text-[20px] leading-tight"} w={spotlight ? "w-44" : "w-32"} />
        <Line type="mt-1 text-[14px]" w="w-28" />
        {/* two tags: 11px type, leading-none, py-1 and a hairline */}
        <div className={`mt-4 flex gap-1.5 ${spotlight ? "md:hidden" : ""}`}>
          <div className={`${bone} h-[21px] w-32 rounded-full`} />
          <div className={`${bone} h-[21px] w-24 rounded-full`} />
        </div>
        <div className={`text-[15px] leading-[1.6] ${spotlight ? "mt-4 md:mt-5 md:text-[16px]" : "mt-4"}`}>
          <Line w="w-full" />
          <Line w="w-4/5" />
          {spotlight ? (
            <div className="hidden md:block">
              <Line w="w-full" />
              <Line w="w-3/5" />
            </div>
          ) : null}
        </div>
      </div>

      {spotlight ? (
        <div className="mt-6 flex flex-col border-t border-stone-100 pt-5 md:mt-0 md:border-t-0 md:border-l md:pt-0 md:pl-8">
          <div className="hidden md:block">
            <Line type="mono-label text-[11px]" w="w-28" />
          </div>
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-4 md:mt-5 md:block">
            {price}
            {button}
          </div>
          <div className="mt-7 hidden md:block">
            <Line type="mono-label text-[11px]" w="w-20" />
            <div className="mt-2 divide-y divide-stone-100 border-y border-stone-100 text-[14px]">
              {["w-44", "w-40", "w-36"].map((w) => (
                <div key={w} className="py-2">
                  <Line w={w} />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3 border-t border-stone-100 pt-5">
            {price}
            {button}
          </div>
        </div>
      )}
    </div>
  );
}

/** The catalog before its listings arrive: the tool strip, the categories, the header and seven cards. */
export function CatalogSkeleton() {
  return (
    <div role="status" className="relative mt-10 md:mt-14">
      <span className="sr-only">Loading the directory</span>

      <div className="border-y border-line bg-canvas/90">
        <div className="wrap grid grid-cols-1 gap-x-6 py-3 lg:grid-cols-12 lg:items-center">
          <div className="hidden lg:col-span-3 lg:block">
            <div className={`${bone} h-3 w-28`} />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-9">
            {/* flex-1 from sm only, as the search pill's: in the phone's column it would take the height to 0 */}
            <div className={`${bone} h-12 rounded-full sm:flex-1`} />
            <div className="flex items-center gap-3">
              <div className={`${bone} h-12 flex-1 rounded-full sm:w-70 sm:flex-none`} />
              <div className={`${bone} h-12 w-24 rounded-full xl:w-44`} />
            </div>
          </div>
        </div>
      </div>

      <div className="wrap grid grid-cols-1 gap-x-6 lg:grid-cols-12">
        <div className="-mx-(--gut) border-b border-line lg:col-span-3 lg:mx-0 lg:mt-8 lg:border-b-0">
          <div className="flex gap-2 overflow-hidden px-(--gut) py-2 lg:flex-col lg:gap-0 lg:p-0">
            {Array.from({ length: 20 }, (_, i) => (
              <div
                key={i}
                className="flex h-11 w-36 shrink-0 items-center justify-between gap-3 rounded-full border border-line px-4 lg:h-8.5 lg:w-full lg:rounded-lg lg:border-0 lg:px-3"
              >
                <div className={`${bone} h-3`} style={{ width: `${48 + ((i * 37) % 40)}%` }} />
                <div className={`${bone} h-3 w-5`} />
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 pt-8 lg:col-span-9">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div>
              <Line type="mono-label text-[11px]" w="w-24" />
              <Line type="mt-3 text-(length:--t-h2) leading-[1.02]" w="w-56" />
            </div>
            <Line type="mono-label text-[11px] sm:mb-2" w="w-52" />
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <CardBones spotlight />
            </div>
            {Array.from({ length: 6 }, (_, i) => (
              <CardBones key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionBones({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="mt-10 border-t border-line pt-6">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[12px] text-muted">{String(n).padStart(2, "0")}</span>
        <div className={`${bone} h-4 w-36`} />
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

/** A specification sheet's five sections before its record arrives. */
export function SpecSheetSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading the specification sheet</span>
      <SectionBones n={1}>
        {["w-full", "w-full", "w-11/12", "w-3/5"].map((w, i) => (
          <div key={i} className={`${bone} mt-2.5 h-3.5 first:mt-0 ${w}`} />
        ))}
      </SectionBones>
      <SectionBones n={2}>
        <div className="divide-y divide-line border-y border-line">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between py-4">
              <div className={`${bone} h-3.5 w-28`} />
              <div className={`${bone} h-3.5 w-40`} />
            </div>
          ))}
        </div>
      </SectionBones>
      <SectionBones n={3}>
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3 bg-surface px-4 py-4">
              <div className={`${bone} size-3.5 rounded-full`} />
              <div className={`${bone} h-3.5 w-3/4`} />
            </div>
          ))}
        </div>
      </SectionBones>
      <SectionBones n={4}>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border-t border-line pt-4">
              <div className={`${bone} h-3 w-10`} />
              <div className={`${bone} mt-3 h-3.5 w-36`} />
              <div className={`${bone} mt-2.5 h-3 w-full`} />
              <div className={`${bone} mt-2 h-3 w-4/5`} />
            </div>
          ))}
        </div>
      </SectionBones>
      <SectionBones n={5}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="mt-4 grid grid-cols-[2rem_1fr] gap-x-3 first:mt-0">
            <div className={`${bone} h-3 w-5`} />
            <div>
              <div className={`${bone} h-3.5 w-44`} />
              <div className={`${bone} mt-2 h-3 w-full`} />
            </div>
          </div>
        ))}
      </SectionBones>
    </div>
  );
}
