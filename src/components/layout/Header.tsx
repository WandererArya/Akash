"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { solutionsNav, mainNav, contactHref } from "@/content/site";
import { Button } from "@/components/ui/Button";

/**
 * TODO(logo): replace with the approved AxonVortex logo SVG (horizontal lockup
 * in the header, monogram under 360px). Brand rules forbid recreating the mark,
 * so this is the plain company name until the files are supplied.
 */
export function Wordmark() {
  return (
    <span className="text-[1.05rem] font-semibold tracking-[0.18em] text-soft-white" data-logo-placeholder>
      AXONVORTEX
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaId = useId();
  const mobileId = useId();
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (state reset during render) and on Escape.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || mobileOpen || megaOpen
          ? "border-b border-[var(--line-soft)] bg-[color-mix(in_oklab,var(--color-void)_78%,transparent)] backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-amber-gold focus:px-4 focus:py-2 focus:text-void">
        Skip to content
      </a>
      <div className="container-av flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="AxonVortex home" className="shrink-0" data-cursor="hover">
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          <div
            ref={megaRef}
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
            onBlur={(e) => {
              if (!megaRef.current?.contains(e.relatedTarget as Node)) setMegaOpen(false);
            }}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls={megaId}
              onClick={() => setMegaOpen((v) => !v)}
              className={`link-underline inline-flex items-center gap-1.5 text-sm font-semibold ${isActive("/solutions") ? "text-soft-white" : "text-muted-gray hover:text-soft-white focus-visible:text-soft-white"}`}
              aria-current={isActive("/solutions") ? "page" : undefined}
            >
              Solutions
              <svg aria-hidden="true" viewBox="0 0 12 12" className={`size-3 transition-transform duration-500 ${megaOpen ? "rotate-180" : ""}`}>
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <div
              id={megaId}
              hidden={!megaOpen}
              className="absolute left-1/2 top-full w-[min(64rem,90vw)] -translate-x-1/2 pt-5"
            >
              <div className="glass grid grid-cols-5 gap-6 !bg-[color-mix(in_oklab,var(--color-void)_96%,var(--color-glass-navy))] p-7">
                {solutionsNav.map((s) => (
                  <div key={s.href} className="flex flex-col gap-3">
                    <Link href={s.href} className="link-underline self-start text-sm font-semibold text-soft-white" data-cursor="hover">
                      {s.label}
                    </Link>
                    <ul className="flex flex-col gap-2">
                      {s.children
                        .filter((c) => c.href !== s.href)
                        .map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="link-underline text-[0.85rem] text-muted-gray hover:text-soft-white focus-visible:text-soft-white" data-cursor="hover">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
                <div className="col-span-5 flex items-center justify-between border-t border-[var(--line-soft)] pt-5">
                  <Link href="/solutions" className="link-underline text-sm font-semibold text-soft-white" data-cursor="hover">
                    Solutions
                  </Link>
                  <Link href="/growth-audit" className="link-underline text-sm text-muted-gray hover:text-soft-white focus-visible:text-soft-white" data-cursor="hover">
                    Get a Digital Growth Audit
                  </Link>
                </div>
              </div>
            </div>
          </div>
          {mainNav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`link-underline text-sm font-semibold ${isActive(l.href) ? "text-soft-white" : "text-muted-gray hover:text-soft-white focus-visible:text-soft-white"}`}
              data-cursor="hover"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <Button href={contactHref} className="!px-5 !py-2.5 !text-sm">
              Contact
            </Button>
          </span>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-[var(--line-strong)] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={mobileId}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-soft-white transition-all duration-500 ${mobileOpen ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-4 bg-soft-white transition-all duration-500 ${mobileOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      <div id={mobileId} hidden={!mobileOpen} className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-[var(--line-soft)] lg:hidden" data-lenis-prevent>
        <nav aria-label="Mobile" className="container-av flex flex-col gap-8 py-8">
          <div className="flex flex-col gap-5">
            <Link href="/solutions" className="text-h3 font-semibold">
              Solutions
            </Link>
            {solutionsNav.map((s) => (
              <div key={s.href} className="flex flex-col gap-2 border-l border-[var(--line-soft)] pl-4">
                <Link href={s.href} className="font-semibold text-soft-white">
                  {s.label}
                </Link>
                {s.children
                  .filter((c) => c.href !== s.href)
                  .map((c) => (
                    <Link key={c.href} href={c.href} className="text-sm text-muted-gray">
                      {c.label}
                    </Link>
                  ))}
              </div>
            ))}
          </div>
          {mainNav.map((l) => (
            <Link key={l.href} href={l.href} className="text-h3 font-semibold">
              {l.label}
            </Link>
          ))}
          <Button href={contactHref} className="self-start">
            Contact
          </Button>
        </nav>
      </div>
    </header>
  );
}
