import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  PhoneIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { footer } from "../data/content";
import { Brand } from "../ui/brand";
import { CopyrightYear } from "./copyright-year";

// 44px tall on a phone, where a thumb taps it; the text height from md
const linkClass = "link-draw inline-flex min-h-11 items-center text-[15px] text-[#d4d4d8] hover:text-white md:min-h-0";

/*
  The close and the footer as one obsidian screen (dealt: footer-dark, close-type). Row one: the close,
  set large, and the one action as a large drawn link (the page keeps its two button styles; a third,
  inverted button on the dark ground would be one style too many). Row two, on the screen's foot: the
  brand, the three link columns, the contact block and the legal line, set apart by air alone.
  The band opens with the same air as the section above it closes with, so the change of ground reads
  as one gap, the page's usual one: 72px a side (below md (--padt + --padb) / 2, from md --padb).
  `coordinate` is the close's place in the page's sheet numbering; `titleId` keeps the heading's id
  unique while another page's footer stays mounted in the background (the router keeps routes alive).
*/
export function SiteFooter({ coordinate = "08 / Get started", titleId = "close-title" }: { coordinate?: string; titleId?: string }) {
  return (
    <footer
      aria-labelledby={titleId}
      className="closing bp-frame relative bg-ink text-canvas [--frame-ink:rgb(255_255_255/0.07)] [--tick-ink:rgb(255_255_255/0.3)]"
    >
      <div className="wrap flex min-h-[100svh] flex-col pt-[calc((var(--padt)_+_var(--padb))_/_2)] pb-[var(--padb)] md:pt-[var(--padb)]">
        {/* row one: the close */}
        <div>
          <p className="mono-label text-[#a3a3a8]">{coordinate}</p>
          <h2
            id={titleId}
            className="mt-5 max-w-[13ch] text-[clamp(44px,6.4vw,100px)] leading-[0.95] font-medium tracking-tighter text-canvas"
          >
            {footer.close.title}
          </h2>
          <div className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[38ch] text-[length:var(--t-lead)] leading-[1.55] text-[#c9c9cc]">{footer.close.line}</p>
            <Link
              href={footer.close.cta.href}
              prefetch={false}
              className="group inline-flex min-h-11 items-center gap-3 self-start border-b border-white/35 pb-2 text-[clamp(24px,2vw,30px)] leading-none font-medium tracking-[-0.02em] text-canvas transition-colors duration-150 ease-[var(--ease-ui)] hover:border-white md:self-auto"
            >
              {footer.close.cta.label}
              <ArrowRightIcon
                weight="light"
                size={26}
                aria-hidden
                className="text-[#6ee7b7] transition-transform duration-150 ease-[var(--ease-ui)] group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* row two: links and the legal line */}
        <div className="mt-auto pt-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12">
            <div className="col-span-2 md:col-span-12 xl:col-span-3">
              <Link href="/" aria-label="Malaysia Blockchain Infrastructure, home" className="inline-block rounded-sm">
                <Brand variant="stacked" tone="dark" />
              </Link>
              <p className="mt-5 max-w-[40ch] text-[14px] leading-[1.65] text-[#a3a3a8]">{footer.brand}</p>
            </div>

            {footer.columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className="md:col-span-3 xl:col-span-2">
                <h3 className="mono-label text-[12px] text-[#a3a3a8]">{col.title}</h3>
                <ul className="mt-2 md:mt-4 md:space-y-3">
                  {col.links.map((link) => {
                    const external = "external" in link && link.external;
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          prefetch={false}
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className={`${linkClass} gap-1`}
                        >
                          {link.label}
                          {external ? (
                            <>
                              <ArrowUpRightIcon weight="light" size={13} aria-hidden />
                              <span className="sr-only">(opens in a new tab)</span>
                            </>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 md:col-span-3">
              <h3 className="mono-label text-[12px] text-[#a3a3a8]">Contact</h3>
              <ul className="mt-2 md:mt-4 md:space-y-3">
                <li>
                  <a href={footer.contact.phone.href} className={`${linkClass} gap-2`}>
                    <PhoneIcon weight="light" size={15} aria-hidden className="shrink-0 text-[#a3a3a8]" />
                    {footer.contact.phone.label}
                  </a>
                </li>
                <li>
                  <a href={footer.contact.email.href} className={`${linkClass} gap-2`}>
                    <EnvelopeSimpleIcon weight="light" size={15} aria-hidden className="shrink-0 text-[#a3a3a8]" />
                    {footer.contact.email.label}
                  </a>
                </li>
                <li>
                  <a
                    href={footer.contact.youtube.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} gap-2`}
                  >
                    <YoutubeLogoIcon weight="light" size={15} aria-hidden className="shrink-0 text-[#a3a3a8]" />
                    {footer.contact.youtube.label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 text-[13px] leading-relaxed text-[#a3a3a8] md:mt-16 md:flex-row md:items-baseline md:justify-between md:gap-8">
            <p>
              &copy; <CopyrightYear /> {footer.legalTail}
            </p>
            <p>{footer.trademarks}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
