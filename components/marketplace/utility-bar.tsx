"use client";

import { useId, useRef, type RefObject } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { CaretDownIcon, ListBulletsIcon, MagnifyingGlassIcon, SquaresFourIcon, XIcon } from "@phosphor-icons/react";
import { CATEGORIES, pad2, SORTS, type SortKey } from "@/lib/marketplace";
import { spring } from "./motion";

export type ViewMode = "grid" | "list";

const VIEWS = [
  { id: "grid", label: "Catalog grid", short: "Grid", Icon: SquaresFourIcon },
  { id: "list", label: "Index list", short: "Index", Icon: ListBulletsIcon },
] as const;

// a pill: the white box holds the label, and the field fills it, so the field's own focus ring rounds the whole pill
const pill =
  "relative h-12 min-w-0 rounded-full border border-line-strong bg-surface transition-colors duration-150 hover:border-ink/40 focus-within:border-ink";
const field = "absolute inset-0 size-full rounded-full bg-transparent text-[15px] text-ink";

/**
 * The catalog's tools, in one strip across the page that sticks under the header from lg: the search
 * (by name, company, category or description; "/" jumps to it), the sort and the view. From lg its
 * columns sit over the catalog's: the category count over the sidebar, the tools over the listings.
 */
export function UtilityBar({
  query,
  onQuery,
  sort,
  onSort,
  view,
  onView,
  searchRef,
}: {
  query: string;
  onQuery: (query: string) => void;
  sort: SortKey;
  onSort: (sort: SortKey) => void;
  view: ViewMode;
  onView: (view: ViewMode) => void;
  searchRef: RefObject<HTMLInputElement | null>;
}) {
  const uid = useId();
  const searchId = `${uid}-search`;
  const sortId = `${uid}-sort`;
  const sortRef = useRef<HTMLSelectElement>(null);

  return (
    <div className="relative z-30 border-y border-line bg-canvas/90 backdrop-blur-md lg:sticky lg:top-(--nav)">
      <div className="wrap grid grid-cols-1 gap-x-6 py-3 lg:grid-cols-12 lg:items-center">
        <p className="mono-label hidden text-[11px] text-muted lg:col-span-3 lg:block">
          Categories <span className="text-ink tabular-nums">{pad2(CATEGORIES.length - 1)}</span>
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-9">
          {/* search */}
          <div className={`${pill} sm:flex-1`}>
            <label
              htmlFor={searchId}
              className="mono-label absolute inset-y-0 left-4 z-10 flex cursor-text items-center gap-2 text-[11px] text-graphite"
            >
              <MagnifyingGlassIcon weight="light" size={16} aria-hidden className="text-ink" />
              Search
            </label>
            <span aria-hidden className="pointer-events-none absolute top-1/2 left-[103px] z-10 h-5 w-px -translate-y-1/2 bg-line-strong" />
            <input
              ref={searchRef}
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && query) {
                  e.preventDefault();
                  onQuery("");
                }
              }}
              placeholder="Product, company or category"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              aria-keyshortcuts="/"
              className={`${field} pr-14 pl-[117px] placeholder:text-muted`}
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  onQuery("");
                  searchRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute top-1/2 right-px z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full text-graphite transition-[color,background-color,transform] duration-150 hover:bg-ink/5 hover:text-ink active:scale-[0.96]"
              >
                <XIcon weight="light" size={16} aria-hidden />
              </button>
            ) : (
              <kbd
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-4 z-10 hidden h-6 min-w-6 -translate-y-1/2 place-items-center rounded-md border border-line-strong bg-canvas px-1.5 font-mono text-[12px] text-graphite lg:grid"
              >
                /
              </kbd>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* sort */}
            <div className={`${pill} flex-1 sm:w-[17.5rem] sm:flex-none`}>
              {/* the label takes the press as the field would: it focuses the select and opens its list */}
              <label
                htmlFor={sortId}
                onClick={() => {
                  try {
                    sortRef.current?.showPicker();
                  } catch {
                    // no picker to open from here (an older browser): the select still takes the focus
                  }
                }}
                className="mono-label absolute inset-y-0 left-4 z-10 flex cursor-pointer items-center text-[11px] text-graphite"
              >
                Sort
              </label>
              <select
                ref={sortRef}
                id={sortId}
                value={sort}
                onChange={(e) => onSort(e.target.value as SortKey)}
                className={`${field} cursor-pointer appearance-none pr-11 pl-[59px]`}
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <CaretDownIcon
                weight="light"
                size={14}
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-4 z-10 -translate-y-1/2 text-graphite"
              />
            </div>

            {/* view */}
            <LayoutGroup id={`${uid}-view`}>
              <div role="group" aria-label="View" className="flex h-12 shrink-0 items-center rounded-full border border-line-strong bg-surface p-[3px]">
                {VIEWS.map(({ id, label, short, Icon }) => {
                  const on = view === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      aria-label={label}
                      onClick={() => onView(id)}
                      // the ::before lays the press past the pill's inset: a 48px tap target on a phone
                      className={`relative flex h-full min-w-11 items-center justify-center gap-2 rounded-full px-3.5 text-[13px] font-medium transition-[color,transform] duration-150 before:absolute before:inset-x-0 before:-inset-y-1 before:content-[''] active:scale-[0.96] ${
                        on ? "text-canvas" : "text-graphite hover:text-ink"
                      }`}
                    >
                      {on ? (
                        <motion.span layoutId="view-pill" aria-hidden transition={spring} className="absolute inset-0 rounded-full bg-ink" />
                      ) : null}
                      <Icon weight={on ? "regular" : "light"} size={17} aria-hidden className="relative" />
                      <span aria-hidden className="relative hidden xl:inline">
                        {short}
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>
        </div>
      </div>
    </div>
  );
}
