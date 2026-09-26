import { home } from "@/content/home";
import { SectionHeading } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <section className="container-av flex min-h-dvh flex-col justify-center gap-10 pt-24">
      <SectionHeading as="h1" label="Home" title={home.hero.title} body={home.hero.body} />
      <div className="flex flex-wrap gap-4">
        <Button href={home.hero.primary.href}>{home.hero.primary.label}</Button>
        <Button href={home.hero.secondary.href} variant="secondary">{home.hero.secondary.label}</Button>
      </div>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
        {["void","glass-navy","electric-blue","amber-gold","soft-white","muted-gray"].map(c=>(
          <div key={c} className="glass p-3 text-xs"><div className="mb-2 h-10 rounded-[var(--radius-chip)] border border-[var(--line-soft)]" style={{background:`var(--color-${c})`}}/>{c}</div>
        ))}
      </div>
    </section>
  );
}
