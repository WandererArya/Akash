import type { Metadata } from "next";
import { LegalDoc } from "@/components/sections/LegalDoc";

// noindex until the bracketed fields are filled in and the terms are reviewed.
export const metadata: Metadata = {
  title: "Terms of Service",
  robots: { index: false, follow: true },
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalDoc file="terms" title="Terms of Service" />;
}
