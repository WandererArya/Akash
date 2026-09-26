import Link from "next/link";
import { solutionsNav, mainNav, tagline } from "@/content/site";
import { Wordmark } from "./Header";
import { CookieSettingsButton } from "./CookieConsent";

const tone = { blue: "text-electric-blue", white: "text-soft-white", amber: "text-amber-gold" } as const;

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--line-soft)]">
      <div className="container-av flex flex-col gap-14 py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-5">
            <Wordmark />
            <p className="text-h3 font-semibold">
              {tagline.parts.map((p) => (
                <span key={p.text} className={tone[p.tone]}>
                  {p.text}{" "}
                </span>
              ))}
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {solutionsNav.slice(0, 3).map((s) => (
            <div key={s.href} className="flex flex-col gap-3">
              <Link href={s.href} className="link-underline self-start text-sm font-semibold">
                {s.label}
              </Link>
              {s.children.map((c) => (
                <Link key={c.href} href={c.href} className="link-underline self-start text-sm text-muted-gray hover:text-soft-white focus-visible:text-soft-white">
                  {c.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="flex flex-col gap-3">
            {solutionsNav.slice(3).map((s) => (
              <Link key={s.href} href={s.href} className="link-underline self-start text-sm font-semibold">
                {s.label}
              </Link>
            ))}
            {[...mainNav, { label: "Contact", href: "/contact" }].map((l) => (
              <Link key={l.href} href={l.href} className="link-underline self-start text-sm text-muted-gray hover:text-soft-white focus-visible:text-soft-white">
                {l.label}
              </Link>
            ))}
          </div>
        </nav>

        <div className="flex flex-col gap-4 border-t border-[var(--line-soft)] pt-8 text-sm text-muted-gray md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} AxonVortex</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy" className="link-underline hover:text-soft-white focus-visible:text-soft-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="link-underline hover:text-soft-white focus-visible:text-soft-white">
              Terms of Service
            </Link>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
