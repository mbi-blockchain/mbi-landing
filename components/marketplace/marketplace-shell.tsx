"use client";

import { useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowCounterClockwiseIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import {
  CATEGORIES,
  matchesSearch,
  pad2,
  searchTerms,
  sortItems,
  SORTS,
  type CatalogItem,
  type Category,
  type SortKey,
} from "@/lib/marketplace";
import { CategorySidebar } from "./category-sidebar";
import { ProductCard } from "./product-card";
import { ProductIndexRow } from "./product-index-row";
import { ProductSpecDrawer } from "./product-spec-drawer";
import { UtilityBar, type ViewMode } from "./utility-bar";
import { spring } from "./motion";

const enter = (i: number) => ({ opacity: 1, y: 0, transition: { ...spring, delay: Math.min(i, 8) * 0.05 } });
const leave = { opacity: 0, scale: 0.98, transition: { duration: 0.16 } };

/**
 * The catalog: the tool strip, the categories and the listings, as a grid of cards or an index, and the
 * specification sheet a listing opens. Everything here answers the visitor at once: the search (every
 * word must match), the category, the sort and the view. The server's listing renders as it stands; only
 * what the visitor changes animates, the new listings arriving in a short stagger.
 */
export function MarketplaceShell({ items, seed }: { items: CatalogItem[]; seed: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [sort, setSort] = useState<SortKey>("featured");
  const [view, setView] = useState<ViewMode>("grid");
  const [moved, setMoved] = useState(false);
  const [sheet, setSheet] = useState<{ id: string; open: boolean } | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const deferredQuery = useDeferredValue(query);
  const terms = useMemo(() => searchTerms(deferredQuery), [deferredQuery]);
  const matched = useMemo(() => items.filter((item) => matchesSearch(item, terms)), [items, terms]);

  // what the search leaves in each category: the counts beside the categories follow the typing
  const counts = useMemo(() => {
    const out = Object.fromEntries(CATEGORIES.map((c) => [c, 0])) as Record<Category, number>;
    out.All = matched.length;
    for (const item of matched) for (const c of item.categoryList) out[c] += 1;
    return out;
  }, [matched]);

  const results = useMemo(
    () => sortItems(category === "All" ? matched : matched.filter((item) => item.categoryList.includes(category)), sort),
    [matched, category, sort],
  );

  const sortSpec = SORTS.find((s) => s.id === sort) ?? SORTS[0];
  // an odd count leaves a cell over: the first listing takes both columns instead
  const spotlight = view === "grid" && results.length % 2 === 1 ? sortSpec.spotlight : null;
  const selected = sheet ? (items.find((item) => item.product_id === sheet.id) ?? null) : null;

  const change =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      setMoved(true);
      set(value);
    };

  const resetFilters = () => {
    setMoved(true);
    setQuery("");
    setCategory("All");
  };

  // a focused listing scrolls clear of the header and the sticky strip (or the category rail on a phone)
  useLayoutEffect(() => {
    const root = document.documentElement;
    const before = root.style.scrollPaddingTop;
    root.style.scrollPaddingTop = "calc(var(--nav) + var(--mk-sticky) + 16px)";
    return () => {
      root.style.scrollPaddingTop = before;
    };
  }, []);

  // the page is hidden by a navigation (the router keeps it mounted): the sheet goes with it
  useLayoutEffect(() => () => setSheet(null), []);

  // "/" jumps to the search from anywhere outside a field
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (document.querySelector("dialog[open]")) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const typed = query.trim();
  const emptyLine =
    typed && category !== "All"
      ? `Nothing listed under ${category} matches “${typed}”.`
      : typed
        ? `No listing matches “${typed}”.`
        : `No solution is listed under ${category} yet.`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative mt-10 md:mt-14">
        <UtilityBar
          query={query}
          onQuery={change(setQuery)}
          sort={sort}
          onSort={change(setSort)}
          view={view}
          onView={change(setView)}
          searchRef={searchRef}
        />

        <div className="wrap grid grid-cols-1 gap-x-6 lg:grid-cols-12">
          <CategorySidebar active={category} counts={counts} onSelect={change(setCategory)} className="lg:col-span-3 lg:mt-8" />

          <div className="min-w-0 pt-8 lg:col-span-9">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <div className="min-w-0">
                <p className="mono-label text-[11px] text-muted">01 / Catalog</p>
                <h2
                  id="catalog-results-title"
                  className="mt-3 text-(length:--t-h2) leading-[1.02] font-medium tracking-[-0.035em] text-ink"
                >
                  {category === "All" ? "All solutions" : category}
                </h2>
              </div>
              <p data-edge-free aria-live="polite" aria-atomic="true" className="mono-label shrink-0 text-[11px] text-graphite sm:pb-2">
                <span className="text-ink tabular-nums">{pad2(results.length)}</span> of {pad2(items.length)} solutions
                <span aria-hidden> · </span>
                <span className="sr-only">, sorted by </span>
                {sortSpec.label}
              </p>
            </div>

            <div className="mt-8">
              <AnimatePresence mode="wait" initial={false}>
                {results.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid min-h-88 place-items-center rounded-2xl border border-dashed border-line-strong bg-surface/70 px-6 py-12 text-center"
                  >
                    <div className="max-w-md">
                      <span className="mx-auto grid size-12 place-items-center rounded-full border border-line bg-canvas text-graphite">
                        <MagnifyingGlassIcon weight="light" size={20} aria-hidden />
                      </span>
                      <h3 className="mt-5 text-[20px] leading-tight font-medium tracking-[-0.02em] text-ink">No solutions match</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-graphite">{emptyLine}</p>
                      <button type="button" onClick={resetFilters} className="btn btn-ink mt-6">
                        <ArrowCounterClockwiseIcon weight="light" size={16} aria-hidden />
                        Reset Filters
                      </button>
                    </div>
                  </motion.div>
                ) : view === "grid" ? (
                  <motion.ul
                    key="grid"
                    aria-labelledby="catalog-results-title"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="relative grid grid-cols-1 gap-4 md:grid-cols-2"
                  >
                    <AnimatePresence mode="popLayout" initial={moved}>
                      {results.map((item, i) => {
                        const spot = spotlight !== null && i === 0;
                        return (
                          <motion.li
                            // the spotlight is its own element: it fades in across both columns, never stretches
                            key={spot ? `${item.product_id}:spotlight` : item.product_id}
                            layout="position"
                            initial={{ opacity: 0, y: 16 }}
                            animate={enter(i)}
                            exit={leave}
                            transition={spring}
                            className={spot ? "md:col-span-2" : undefined}
                          >
                            <ProductCard
                              item={item}
                              index={i}
                              spotlight={spot ? spotlight : null}
                              seed={seed}
                              onInspect={(id) => setSheet({ id, open: true })}
                            />
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </motion.ul>
                ) : (
                  <motion.ul
                    key="list"
                    aria-labelledby="catalog-results-title"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="relative divide-y divide-stone-200 border-y border-stone-200"
                  >
                    <AnimatePresence mode="popLayout" initial={moved}>
                      {results.map((item, i) => (
                        <motion.li key={item.product_id} layout="position" initial={{ opacity: 0, y: 12 }} animate={enter(i)} exit={leave} transition={spring}>
                          <ProductIndexRow item={item} index={i} seed={seed} onInspect={(id) => setSheet({ id, open: true })} />
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <ProductSpecDrawer
          item={selected}
          open={!!sheet?.open}
          seed={seed}
          onClose={() => setSheet((s) => (s ? { ...s, open: false } : s))}
          onClosed={() => setSheet(null)}
        />
      </div>
    </MotionConfig>
  );
}
