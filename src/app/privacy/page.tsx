import type { Metadata } from "next";
import { LegalDoc } from "@/components/sections/LegalDoc";

// noindex until the bracketed fields are filled in and the policy is reviewed.
export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false, follow: true },
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalDoc file="privacy" title="Privacy Policy" />;
}
