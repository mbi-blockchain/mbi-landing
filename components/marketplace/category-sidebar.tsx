"use client";

import { useId } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { CATEGORIES, pad2, type Category } from "@/lib/marketplace";
import { spring } from "./motion";

/**
 * The twenty categories with their live counts (what the search leaves in each). One list for every
 * width: below lg a rail of chips that scrolls sideways and sticks under the header; from lg the sticky
 * column beside the catalog. A category with nothing in it is dimmed and can still be chosen. One emerald
 * marker (a shared layoutId) springs to the category in force.
 */
export function CategorySidebar({
  active,
  counts,
  onSelect,
  className = "",
}: {
  active: Category;
  counts: Record<Category, number>;
  onSelect: (category: Category) => void;
  className?: string;
}) {
  const uid = useId();

  return (
    <div
      role="group"
      aria-label="Filter by category"
      className={`sticky top-(--nav) z-20 -mx-(--gut) border-b border-line bg-canvas/90 backdrop-blur-md lg:top-[calc(var(--nav)+var(--mk-bar)+24px)] lg:mx-0 lg:self-start lg:border-b-0 lg:bg-transparent lg:backdrop-blur-none ${className}`}
    >
      <LayoutGroup id={uid}>
        <ul className="flex gap-2 overflow-x-auto px-(--gut) py-2 [scrollbar-width:none] lg:max-h-[calc(100svh-var(--nav)-var(--mk-bar)-48px)] lg:flex-col lg:gap-0 lg:overflow-x-visible lg:overflow-y-auto lg:p-0 lg:[scrollbar-width:thin]">
          {CATEGORIES.map((category) => {
            const count = counts[category] ?? 0;
            const on = category === active;
            const empty = count === 0;
            return (
              <li key={category} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => onSelect(category)}
                  // the ring is drawn inside: the scrolling list would clip one drawn outside
                  className={`relative flex min-h-11 w-full items-center gap-2.5 rounded-full border px-4 text-left text-[14px] whitespace-nowrap transition-[color,background-color,border-color,transform] duration-150 focus-visible:outline-offset-[-2px] active:scale-[0.98] lg:min-h-[34px] lg:justify-between lg:rounded-lg lg:border-0 lg:px-3 lg:whitespace-normal ${
                    on
                      ? "border-transparent font-medium text-accent-deep"
                      : `border-line bg-surface hover:border-line-strong lg:bg-transparent lg:hover:bg-ink/4 ${
                          empty ? "text-muted" : "text-ink"
                        }`
                  }`}
                >
                  {on ? (
                    <motion.span
                      layoutId="category-marker"
                      aria-hidden
                      transition={spring}
                      className="absolute inset-0 rounded-full bg-accent-tint ring-1 ring-accent/35 ring-inset lg:rounded-lg lg:shadow-[inset_2px_0_0_var(--color-accent)] lg:ring-0"
                    />
                  ) : null}
                  <span className="relative">{category}</span>
                  <span
                    className={`relative font-mono text-[12px] tabular-nums ${on ? "text-accent-deep" : empty ? "text-muted" : "text-graphite"}`}
                  >
                    <span className="sr-only">, </span>
                    {pad2(count)}
                    <span className="sr-only"> {count === 1 ? "solution" : "solutions"}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </LayoutGroup>
    </div>
  );
}
