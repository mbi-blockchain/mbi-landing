import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { nav } from "../data/content";
import { Brand } from "../ui/brand";
import { MotionToggle } from "../motion/motion-toggle";
import { MobileNav } from "./mobile-nav";

/*
  The frosted bar: the skip link, the brand, three links, the motion switch, Sign In and the obsidian
  Get Started. The pages this app serves (the landing and the marketplace) are prefetched; the routes it
  does not (/auth/*) are served by the rest of the site and never are. `current` is the page's own link
  (aria-current), `skipTo` the id of the page's <main>.
*/
const LOCAL = new Set<string>(["/", "/marketplace"]);

export function SiteHeader({ current = "/", skipTo = "main" }: { current?: string; skipTo?: string }) {
  return (
    <header className="nav fixed inset-x-0 top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <a
        href={`#${skipTo}`}
        className="sr-only z-80 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-canvas focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="wrap flex h-[var(--nav)] items-center gap-6">
        <Link
          href={nav.brand.href}
          aria-label={`${nav.brand.name}, home`}
          className="mr-auto inline-flex min-h-11 items-center rounded-sm"
        >
          <Brand />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-9">
            {nav.links.map((link) => {
              const external = "external" in link && link.external;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={LOCAL.has(link.href) ? undefined : false}
                    aria-current={link.href === current ? "page" : undefined}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="link-draw inline-flex items-center gap-1 text-[15px] font-medium text-graphite hover:text-ink aria-[current=page]:text-ink"
                  >
                    {link.label}
                    {external ? (
                      <>
                        <ArrowUpRightIcon weight="light" size={14} aria-hidden />
                        <span className="sr-only">(opens in a new tab)</span>
                      </>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 lg:ml-4 lg:gap-3">
          <MotionToggle />
          <Link
            href={nav.signIn.href}
            prefetch={false}
            className="link-draw hidden text-[15px] font-medium text-ink lg:ml-3 lg:inline-block"
          >
            {nav.signIn.label}
          </Link>
          <Link href={nav.getStarted.href} prefetch={false} className="btn btn-ink btn-sm hidden lg:inline-flex">
            {nav.getStarted.label}
          </Link>
          <MobileNav links={nav.links} signIn={nav.signIn} getStarted={nav.getStarted} current={current} local={[...LOCAL]} />
        </div>
      </div>
    </header>
  );
}
