import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/content/site";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Cursor } from "@/components/motion/Cursor";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AxonVortex — Build Smarter. Market Better. Grow Faster.",
    template: "%s — AxonVortex",
  },
  // Taken from the Home hero copy; dedicated meta descriptions were not supplied.
  description: "AI-driven digital growth for businesses ready to move forward.",
  openGraph: { type: "website", siteName: "AxonVortex" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0f2747",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        {/* Flags JS early so pre-hydration reveal guards apply without a flash. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <SmoothScroll>
          <Header />
          {/* overflow-x: clip — scattered "loose parts" start off-grid and must never
              widen the page (clip on <main> keeps sticky/pinning working and,
              unlike on <body>, is not propagated to the viewport). */}
          <main id="main" className="overflow-x-clip">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        <Cursor />
        <CookieConsent />
      </body>
    </html>
  );
}
