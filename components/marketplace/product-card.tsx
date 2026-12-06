"use client";

import { motion } from "framer-motion";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { pad2, type CatalogItem } from "@/lib/marketplace";
import { ProductLogo } from "./product-logo";
import { spring } from "./motion";

type Props = {
  item: CatalogItem;
  index: number;
  /** set on the spotlight, the first result laid across both columns: what put it first ("Featured") */
  spotlight?: string | null;
  /** seed data: the prices are illustrative (data-assumed) */
  seed: boolean;
  onInspect: (id: string) => void;
};

/** At most two category tags on a card, and how many more the sheet lists. */
function Tags({ categories, className = "" }: { categories: CatalogItem["categoryList"]; className?: string }) {
  const shown = categories.slice(0, 2);
  const more = categories.length - shown.length;
  return (
    <ul className={`mt-4 flex flex-wrap gap-1.5 ${className}`}>
      {shown.map((category) => (
        <li key={category} className="rounded-full border border-stone-200 px-2.5 py-1 font-mono text-[11px] leading-none text-graphite">
          {category}
        </li>
      ))}
      {more > 0 ? (
        <li className="rounded-full px-1.5 py-1 font-mono text-[11px] leading-none text-muted">
          +{more}
          <span className="sr-only"> more</span>
        </li>
      ) : null}
    </ul>
  );
}

/** The card's one control: the obsidian "Inspect Specs", answering a hover anywhere on the card. */
function InspectButton({ name, onInspect, className = "" }: { name: string; onInspect: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onInspect}
      aria-haspopup="dialog"
      aria-label={`Inspect Specs for ${name}`}
      className={`btn btn-ink md:btn-sm relative z-20 shrink-0 group-hover:bg-[#2a2b2f] ${className}`}
    >
      Inspect Specs
      <ArrowRightIcon weight="light" size={15} aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5" />
    </button>
  );
}

/**
 * A listing in the catalog grid: logo with its status dot, name, company, two category tags, two lines of
 * description, and the price range beside Inspect Specs, the button that opens the specification sheet (a
 * press anywhere on the card does too); it lifts 3px on hover and presses to 0.98. The spotlight is the same
 * listing laid across both columns, the price and the action in a column of their own.
 */
export function ProductCard({ item, index, spotlight = null, seed, onInspect }: Props) {
  const inspect = () => onInspect(item.product_id);
  const price = (
    <>
      <p className="mono-label text-[11px] text-muted">Starting from</p>
      <p
        data-assumed={seed || undefined}
        className={`mt-1.5 font-mono text-ink ${spotlight ? "text-[15px] leading-snug xl:text-[17px]" : "text-[14px] leading-snug"}`}
      >
        {item.priceLabel}
      </p>
    </>
  );

  return (
    <motion.article
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      // the press scale is for the pointer: without a tabindex of its own, Motion would make the card a second
      // tab stop beside its button, one that does nothing
      tabIndex={-1}
      transition={spring}
      className={`group relative flex h-full flex-col rounded-2xl border border-stone-200/90 bg-white shadow-[0_20px_40px_-15px_rgba(17,18,20,0.06)] transition-[border-color,box-shadow] duration-200 hover:border-stone-300 hover:shadow-[0_24px_48px_-20px_rgba(17,18,20,0.12)] ${
        spotlight ? "p-6 md:grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-x-8 md:p-8" : "p-6"
      }`}
    >
      <div className="flex min-w-0 flex-col">
        <div className="flex items-start justify-between gap-4">
          <ProductLogo name={item.product_name} src={item.product_logo_url} size={spotlight ? "lg" : "md"} />
          <p className={`font-mono text-[11px] tracking-[0.06em] uppercase ${spotlight ? "text-accent-deep md:hidden" : "text-muted"}`}>
            {spotlight ? `01 · ${spotlight}` : pad2(index + 1)}
          </p>
        </div>
        <h3
          className={`font-medium tracking-[-0.02em] text-ink ${
            spotlight ? "mt-6 text-[24px] leading-[1.1] md:text-[28px]" : "mt-5 text-[20px] leading-tight"
          }`}
        >
          {item.product_name}
        </h3>
        <p className="mt-1 text-[14px] text-graphite">{item.company_name}</p>
        {/* the spotlight lists every category in its own column from md */}
        <Tags categories={item.categoryList} className={spotlight ? "md:hidden" : ""} />
        {/* the clamp's ellipsis on the paragraph; the box around it clips the lines the clamp hides */}
        <div className={`overflow-hidden ${spotlight ? "mt-4 md:mt-5" : "mt-4"}`}>
          <p
            className={`text-graphite ${
              spotlight ? "line-clamp-2 text-[15px] leading-[1.6] md:line-clamp-4 md:text-[16px]" : "line-clamp-2 text-[15px] leading-[1.6]"
            }`}
          >
            {item.description}
          </p>
        </div>
      </div>

      {spotlight ? (
        <div className="mt-6 flex flex-col border-t border-stone-100 pt-5 md:mt-0 md:border-t-0 md:border-l md:pt-0 md:pl-8">
          <p className="mono-label hidden items-center gap-2 text-[11px] text-accent-deep md:flex">
            <span aria-hidden className="size-1.5 bg-accent" />
            01 · {spotlight}
          </p>
          {/* the price and the action first: on a desktop screen the featured listing's action shows on load */}
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-4 md:mt-5 md:block">
            <div className="min-w-0">{price}</div>
            <InspectButton name={item.product_name} onInspect={inspect} className="md:mt-5" />
          </div>
          <div className="mt-7 hidden md:block">
            <p className="mono-label text-[11px] text-muted">Listed under</p>
            <ul className="mt-2 divide-y divide-stone-100 border-y border-stone-100 text-[14px] text-ink">
              {item.categoryList.map((category) => (
                <li key={category} className="py-2">
                  {category}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3 border-t border-stone-100 pt-5">
            <div className="min-w-0">{price}</div>
            <InspectButton name={item.product_name} onInspect={inspect} />
          </div>
        </div>
      )}

      {/* a press anywhere on the card opens the sheet too; keyboards and screen readers use the button */}
      <div aria-hidden onClick={inspect} className="absolute inset-0 z-10 cursor-pointer rounded-2xl" />
    </motion.article>
  );
}
