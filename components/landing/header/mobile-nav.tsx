"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRightIcon, ListIcon, XIcon } from "@phosphor-icons/react";

type NavLink = { label: string; href: string; external?: boolean };

const spring = { type: "spring", stiffness: 100, damping: 20 } as const;

/** Below 1024px: a menu button and a full-height sheet that springs in under the bar. */
export function MobileNav({
  links,
  signIn,
  getStarted,
  current = "/",
  local = ["/"],
}: {
  links: readonly NavLink[];
  signIn: NavLink;
  getStarted: NavLink;
  /** the page's own link, marked aria-current */
  current?: string;
  /** the routes this app serves, prefetched; the rest of the site's are not */
  local?: readonly string[];
}) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = before;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 place-items-center rounded-full border border-ink/30 text-ink transition-colors duration-150 hover:bg-ink/[0.04] active:scale-[0.96]"
      >
        {open ? <XIcon weight="light" size={18} aria-hidden /> : <ListIcon weight="light" size={18} aria-hidden />}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="sheet"
            id="mobile-menu"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={reduced ? { duration: 0.15 } : spring}
            className="fixed inset-x-0 top-[var(--nav)] bottom-0 z-40 overflow-y-auto border-t border-line bg-canvas"
          >
            <nav aria-label="Main" className="wrap flex min-h-full flex-col pt-8 pb-10">
              <ul className="border-t border-line">
                {links.map((link, i) => (
                  <li key={link.href} className="border-b border-line">
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      prefetch={local.includes(link.href) ? undefined : false}
                      onClick={close}
                      aria-current={link.href === current ? "page" : undefined}
                      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-baseline gap-5 py-5 text-[28px] leading-none font-medium tracking-[-0.03em] text-ink"
                    >
                      <span className="mono-label w-6 text-muted">0{i + 1}</span>
                      <span className="flex-1">{link.label}</span>
                      {link.external ? (
                        <>
                          <ArrowUpRightIcon weight="light" size={20} aria-hidden className="self-center text-muted" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
                <Link href={signIn.href} prefetch={false} onClick={close} className="btn btn-secondary w-full">
                  {signIn.label}
                </Link>
                <Link href={getStarted.href} prefetch={false} onClick={close} className="btn btn-ink w-full">
                  {getStarted.label}
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
