"use client";

import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { Placeholder } from "@/components/ui/primitives";

/**
 * Consent gate promised in the Privacy Policy (§4). Strictly-necessary storage
 * only records the choice; analytics/advertising scripts load solely after an
 * explicit opt-in AND only when their IDs are configured.
 */
type Consent = { analytics: boolean; advertising: boolean };
const KEY = "av-consent-v1";
const EVT = "av-consent-change";

function read(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}
function write(c: Consent) {
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {}
  window.dispatchEvent(new Event(EVT));
}
const subscribe = (cb: () => void) => {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
};
const snapshot = () => {
  try {
    return localStorage.getItem(KEY) ?? "none";
  } catch {
    return "none";
  }
};

export function openCookieSettings() {
  window.dispatchEvent(new Event("av-open-cookie-settings"));
}

export function CookieSettingsButton() {
  return (
    <button type="button" onClick={openCookieSettings} className="link-underline hover:text-soft-white focus-visible:text-soft-white">
      Cookie settings
    </button>
  );
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export function CookieConsent() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "ssr");
  const consent = raw === "none" || raw === "ssr" ? null : read();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Consent>({ analytics: false, advertising: false });

  const show = raw === "none" || open;

  const openSettings = useCallback(() => {
    setDraft(read() ?? { analytics: false, advertising: false });
    setOpen(true);
  }, []);

  useEffect(() => {
    window.addEventListener("av-open-cookie-settings", openSettings);
    // Links in the Privacy Policy point at #cookie-settings.
    const onHash = () => {
      if (location.hash === "#cookie-settings") openSettings();
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("av-open-cookie-settings", openSettings);
      window.removeEventListener("hashchange", onHash);
    };
  }, [openSettings]);

  const save = (c: Consent) => {
    write(c);
    setOpen(false);
  };

  return (
    <>
      {consent?.analytics && GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {consent?.advertising && PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}

      {show && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-title"
          className="glass fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-2xl flex-col gap-4 p-5 text-sm md:inset-x-6 md:bottom-6 md:p-6"
        >
          <h2 id="cookie-title" className="font-semibold">
            <Placeholder>Cookie preferences — banner heading not provided</Placeholder>
          </h2>
          <p className="text-muted-gray">
            <Placeholder>
              Banner copy not provided. Suggested content: what analytics and advertising cookies do, and that declining won&apos;t affect using the site.
            </Placeholder>{" "}
            <Link href="/privacy" className="link-underline text-soft-white">
              Privacy Policy
            </Link>
          </p>
          {open && (
            <fieldset className="flex flex-col gap-3">
              <legend className="sr-only">Cookie categories</legend>
              <label className="flex items-center gap-3">
                <input type="checkbox" checked disabled className="size-4 accent-amber-gold" /> Strictly necessary
              </label>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={draft.analytics}
                  onChange={(e) => setDraft((d) => ({ ...d, analytics: e.target.checked }))}
                  className="size-4 accent-amber-gold"
                />
                Analytics
              </label>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={draft.advertising}
                  onChange={(e) => setDraft((d) => ({ ...d, advertising: e.target.checked }))}
                  className="size-4 accent-amber-gold"
                />
                Advertising
              </label>
            </fieldset>
          )}
          <div className="flex flex-wrap gap-3">
            {open ? (
              <button type="button" onClick={() => save(draft)} className="rounded-full bg-amber-gold px-5 py-2 font-semibold text-void hover:bg-soft-white focus-visible:bg-soft-white">
                Save choices
              </button>
            ) : (
              <>
                <button type="button" onClick={() => save({ analytics: true, advertising: true })} className="rounded-full bg-amber-gold px-5 py-2 font-semibold text-void hover:bg-soft-white focus-visible:bg-soft-white">
                  Accept all
                </button>
                <button type="button" onClick={() => save({ analytics: false, advertising: false })} className="rounded-full border border-[var(--line-strong)] px-5 py-2 font-semibold hover:bg-glass-navy focus-visible:bg-glass-navy">
                  Decline non-essential
                </button>
                <button type="button" onClick={openSettings} className="link-underline px-2 py-2 text-muted-gray hover:text-soft-white">
                  Choose
                </button>
              </>
            )}
          </div>
        </section>
      )}
    </>
  );
}
