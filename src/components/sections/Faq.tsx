import { faq } from "@/content/authority";

/** FAQ as native disclosures (keyboard/screen-reader friendly) + FAQPage schema. */
export function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="flex flex-col border-t border-[var(--line-soft)]">
        {faq.map((f) => (
          <details key={f.q} className="faq group border-b border-[var(--line-soft)]">
            <summary className="flex items-center justify-between gap-6 py-6 text-h3 font-semibold hover:text-amber-gold focus-visible:text-amber-gold" data-cursor="hover">
              {f.q}
              <span aria-hidden="true" className="faq-icon grid size-9 shrink-0 place-items-center rounded-full border border-[var(--line-strong)] text-lg">
                +
              </span>
            </summary>
            <p className="max-w-3xl pb-7 text-muted-gray">{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
